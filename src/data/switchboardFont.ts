// 5x7 crisp bitmap font for the interactive Switchboard hero
const GLYPHS: Record<string, string[]> = {
  W: [
    '10001',
    '10001',
    '10001',
    '10101',
    '10101',
    '11011',
    '10001',
  ],
  I: [
    '111',
    '010',
    '010',
    '010',
    '010',
    '010',
    '111',
  ],
  L: [
    '1000',
    '1000',
    '1000',
    '1000',
    '1000',
    '1000',
    '1111',
  ],
  D: [
    '1110',
    '1001',
    '1001',
    '1001',
    '1001',
    '1001',
    '1110',
  ],
  B: [
    '1110',
    '1001',
    '1001',
    '1110',
    '1001',
    '1001',
    '1110',
  ],
  U: [
    '1001',
    '1001',
    '1001',
    '1001',
    '1001',
    '1001',
    '0110',
  ],
  E: [
    '1111',
    '1000',
    '1000',
    '1110',
    '1000',
    '1000',
    '1111',
  ],
  A: [
    '0110',
    '1001',
    '1001',
    '1111',
    '1001',
    '1001',
    '1001',
  ],
  F: [
    '1111',
    '1000',
    '1000',
    '1110',
    '1000',
    '1000',
    '1000',
  ],
  S: [
    '0111',
    '1000',
    '1000',
    '0110',
    '0001',
    '0001',
    '1110',
  ],
  T: [
    '11111',
    '00100',
    '00100',
    '00100',
    '00100',
    '00100',
    '00100',
  ],
  C: [
    '0111',
    '1000',
    '1000',
    '1000',
    '1000',
    '1000',
    '0111',
  ],
  K: [
    '1001',
    '1010',
    '1100',
    '1000',
    '1100',
    '1010',
    '1001',
  ],
  ' ': [
    '00',
    '00',
    '00',
    '00',
    '00',
    '00',
    '00',
  ],
  '2': [
    '0110',
    '1001',
    '0001',
    '0010',
    '0100',
    '1000',
    '1111',
  ],
  '8': [
    '0110',
    '1001',
    '1001',
    '0110',
    '1001',
    '1001',
    '0110',
  ],
  '0': [
    '0110',
    '1001',
    '1001',
    '1001',
    '1001',
    '1001',
    '0110',
  ],
  '6': [
    '0111',
    '1000',
    '1000',
    '1110',
    '1001',
    '1001',
    '0110',
  ],
}

export interface GridSpec {
  cols: number
  rows: number
  cells: boolean[]
}

export function buildWordGrid(word: string, cols: number, rows: number): GridSpec {
  const letters = word.toUpperCase().split('')
  const glyphRows = 7
  const gap = 1
  const widths = letters.map((ch) => (GLYPHS[ch] ?? GLYPHS[' '])[0].length)
  const totalWordWidth = widths.reduce((sum, w) => sum + w, 0) + Math.max(0, letters.length - 1) * gap

  const cells = new Array<boolean>(cols * rows).fill(false)
  const startCol = Math.max(0, Math.floor((cols - totalWordWidth) / 2))
  const startRow = Math.max(0, Math.floor((rows - glyphRows) / 2))

  let cursorCol = startCol
  for (let i = 0; i < letters.length; i++) {
    const pattern = GLYPHS[letters[i]] ?? GLYPHS[' ']
    const w = pattern[0].length
    for (let r = 0; r < glyphRows; r++) {
      const targetRow = startRow + r
      if (targetRow < 0 || targetRow >= rows) continue
      for (let c = 0; c < w; c++) {
        const targetCol = cursorCol + c
        if (targetCol < 0 || targetCol >= cols) continue
        if (pattern[r][c] === '1') {
          cells[targetRow * cols + targetCol] = true
        }
      }
    }
    cursorCol += w + gap
  }

  return { cols, rows, cells }
}

export function buildTwoLineGrid(line1: string, line2: string, cols: number, rows: number): GridSpec {
  const g1 = buildWordGrid(line1, cols, 7)
  const g2 = buildWordGrid(line2, cols, 7)
  const cells = new Array<boolean>(cols * rows).fill(false)
  const topOffset = Math.max(0, Math.floor((rows - 15) / 2))
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < cols; c++) {
      if (topOffset + r < rows) {
        cells[(topOffset + r) * cols + c] = g1.cells[r * cols + c]
      }
      if (topOffset + 8 + r < rows) {
        cells[(topOffset + 8 + r) * cols + c] = g2.cells[r * cols + c]
      }
    }
  }
  return { cols, rows, cells }
}
