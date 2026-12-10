export type Sprite = { rows: string[]; palette: Record<string, string> }

const CAT_ROWS = [
  '............O....O..',
  '...........OPO..OPO.',
  '...........OBBOOBBO.',
  '..........OBBBBBBBBO',
  '..........OBBEBBBEBO',
  '..........OBBEBBBEBO',
  '..........OCBBBNBBCO',
  '...........OBBBBBBO.',
  '..O.........OBBBBO..',
  '.OBO......OOBBBBBBO.',
  '.OBO.....OBBBBBBBBO.',
  '..OBO...OBBBBBBBBBO.',
  '...OBOOOBBBBBBBBBBO.',
  '....OBBBBBBBBBBBBBO.',
  '....OBBBBBBBBBBBBBO.',
  '....OBBBBBOBBBBOBBO.',
  '....OBBBBOOBBBOOBBO.',
  '.....OOOOO.OOOO.OO..',
]

export const BLACK_CAT: Sprite = {
  rows: CAT_ROWS,
  palette: {
    O: '#120d16',
    B: '#2b2433',
    E: '#ffd84a',
    P: '#ff9ec0',
    N: '#ff7aa8',
    C: '#4a3446',
  },
}

export const BEIGE_CAT: Sprite = {
  rows: CAT_ROWS,
  palette: {
    O: '#7a5a3e',
    B: '#ecd5b0',
    E: '#3a2a20',
    P: '#ff9ec0',
    N: '#ff7aa8',
    C: '#ffb3c8',
  },
}

export const HEART: Sprite = {
  rows: [
    '.OO...OO.',
    'OPWO.OPPO',
    'OPWPOPPPO',
    'OPPPPPPPO',
    '.OPPPPPO.',
    '..OPPPO..',
    '...OPO...',
    '....O....',
  ],
  palette: { O: '#5a2a3c', P: '#ff6b9d', W: '#fff6f8' },
}

export const HEART_EMPTY: Sprite = {
  rows: HEART.rows,
  palette: { O: '#5a2a3c', P: '#fff6f8', W: '#fff6f8' },
}

export const LOCK_BODY: Sprite = {
  rows: [
    '..OOO...OOO..',
    '.OFFFO.OFFFO.',
    'OFLFFFOFFFFFO',
    'OFLFFFFFFFFFO',
    'OFFFFFKFFFFFO',
    'OFFFFKKKFFFFO',
    '.OFFFFKFFFFO.',
    '..OFFFKFFFO..',
    '...OFFFFFO...',
    '....OFFFO....',
    '.....OFO.....',
    '......O......',
  ],
  palette: { O: '#5a2a3c', F: '#ff8fb3', L: '#ffe0ea', K: '#5a2a3c' },
}

export const LOCK_SHACKLE: Sprite = {
  rows: [
    '....OOOOO....',
    '...OSSSSSO...',
    '..OSSOOOSSO..',
    '..OSO...OSO..',
    '..OSO...OSO..',
    '..OSO...OSO..',
  ],
  palette: { O: '#5a2a3c', S: '#e9b8c9' },
}

export const CAMERA: Sprite = {
  rows: [
    '...OOOO.........',
    '..OFFFFO...OOOO.',
    'OOOOOOOOOOOOOOOO',
    'OBBBBBOOOOBBBBBO',
    'OBBBBOLLLLOBBRBO',
    'OBBBOLLGGLLOBBBO',
    'OBBBOLGWGGLOBBBO',
    'OBBBOLLGGLLOBBBO',
    'OBBBBOLLLLOBBBBO',
    'OBBBBBOOOOBBBBBO',
    'OOOOOOOOOOOOOOOO',
  ],
  palette: {
    O: '#5a2a3c',
    B: '#ff8fb3',
    F: '#fff6f8',
    L: '#ffd1df',
    G: '#3a1a2a',
    W: '#fff6f8',
    R: '#e0245e',
  },
}

export const WOLFSBANE: Sprite = {
  rows: [
    '....HH...',
    '...HPPH..',
    '...PPDP..',
    '....PP...',
    '.HH.G....',
    'HPPHG.HH.',
    'PPDPGHPPH',
    '.PP.GPDPP',
    '....G.PP.',
    '.HH.G....',
    'HPPHG.HH.',
    'PPDPGHPPH',
    '.PP.GPDPP',
    '....G.PP.',
    '.LL.G.LL.',
    '..LLGLL..',
    '....G....',
    '....G....',
    '....G....',
    '....G....',
  ],
  palette: {
    H: '#b9a3f0',
    P: '#7b5fc7',
    D: '#4b3592',
    G: '#4f8a4f',
    L: '#6fb06f',
  },
}
