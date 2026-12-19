import { mount, type VueWrapper } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../App.vue'

function cellAt(wrapper: VueWrapper, row: number, column: number) {
  return wrapper.get(`button[aria-label^="Row ${row}, column ${column},"]`)
}

function newRoundButton(wrapper: VueWrapper) {
  const button = wrapper.findAll('button').find((candidate) => candidate.text() === 'New round')

  if (!button) {
    throw new Error('New round button not found')
  }

  return button
}

function cellButtons(wrapper: VueWrapper) {
  return wrapper.findAll('button[aria-label^="Row "]')
}

async function clickCell(wrapper: VueWrapper, index: number): Promise<void> {
  const row = Math.floor(index / 3) + 1
  const column = (index % 3) + 1
  await cellAt(wrapper, row, column).trigger('click')
}

async function playMoves(wrapper: VueWrapper, moves: readonly number[]): Promise<void> {
  for (const move of moves) {
    await clickCell(wrapper, move)
  }
}

describe('App', () => {
  it('renders the title, an empty board and an accessible status region', () => {
    const wrapper = mount(App)

    expect(wrapper.get('h1').text()).toBe('Tic-Tac-Toe')

    const status = wrapper.get('[role="status"]')
    expect(status.text()).toBe("Player X's turn")
    expect(status.attributes('aria-live')).toBe('polite')
    expect(status.attributes('aria-atomic')).toBe('true')

    const cells = cellButtons(wrapper)
    expect(cells).toHaveLength(9)
    expect(cells[0]?.attributes('aria-label')).toBe('Row 1, column 1, empty')
    expect(cells[8]?.attributes('aria-label')).toBe('Row 3, column 3, empty')

    for (const cell of cells) {
      expect(cell.text()).toBe('')
      expect(cell.attributes('aria-disabled')).toBe('false')
    }

    expect(newRoundButton(wrapper).exists()).toBe(true)
  })

  it('places alternating X and O marks and ignores an occupied cell', async () => {
    const wrapper = mount(App)

    await clickCell(wrapper, 0)

    const topLeft = cellAt(wrapper, 1, 1)
    expect(topLeft.text()).toBe('X')
    expect(topLeft.attributes('aria-label')).toBe('Row 1, column 1, X')
    expect(topLeft.attributes('aria-disabled')).toBe('true')
    expect(wrapper.get('[role="status"]').text()).toBe("Player O's turn")

    await clickCell(wrapper, 0)
    expect(topLeft.text()).toBe('X')
    expect(wrapper.get('[role="status"]').text()).toBe("Player O's turn")

    await clickCell(wrapper, 4)
    expect(cellAt(wrapper, 2, 2).text()).toBe('O')
    expect(wrapper.get('[role="status"]').text()).toBe("Player X's turn")
  })

  it('announces X as the winner, highlights the winning cells and locks the board', async () => {
    const wrapper = mount(App)

    await playMoves(wrapper, [0, 3, 1, 4, 2])

    expect(wrapper.get('[role="status"]').text()).toBe('Player X wins!')

    const winningCells = wrapper.findAll('button[aria-label$="winning cell"]')
    expect(winningCells).toHaveLength(3)
    expect(winningCells.map((cell) => cell.text())).toEqual(['X', 'X', 'X'])
    expect(winningCells[0]?.attributes('aria-label')).toBe('Row 1, column 1, X, winning cell')

    for (const cell of cellButtons(wrapper)) {
      expect(cell.attributes('aria-disabled')).toBe('true')
    }

    await clickCell(wrapper, 5)
    expect(cellAt(wrapper, 2, 3).text()).toBe('')
    expect(wrapper.get('[role="status"]').text()).toBe('Player X wins!')
  })

  it('announces a draw after a full board with no winner', async () => {
    const wrapper = mount(App)

    // Final board: X O X / X O O / O X X
    await playMoves(wrapper, [0, 1, 2, 4, 3, 5, 7, 6, 8])

    expect(wrapper.get('[role="status"]').text()).toBe("It's a draw!")
    expect(wrapper.findAll('button[aria-label$="winning cell"]')).toHaveLength(0)

    const cells = cellButtons(wrapper)
    expect(cells.map((cell) => cell.text())).toEqual(['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'])

    for (const cell of cells) {
      expect(cell.attributes('aria-disabled')).toBe('true')
    }
  })

  it('clears the board, winning highlight and status when starting a new round', async () => {
    const wrapper = mount(App)

    await playMoves(wrapper, [0, 3, 1, 4, 2])
    await newRoundButton(wrapper).trigger('click')

    expect(wrapper.get('[role="status"]').text()).toBe("Player X's turn")
    expect(wrapper.findAll('button[aria-label$="winning cell"]')).toHaveLength(0)

    for (const cell of cellButtons(wrapper)) {
      expect(cell.text()).toBe('')
      expect(cell.attributes('aria-disabled')).toBe('false')
    }

    await clickCell(wrapper, 0)
    expect(cellAt(wrapper, 1, 1).text()).toBe('X')
    expect(wrapper.get('[role="status"]').text()).toBe("Player O's turn")
  })
})
