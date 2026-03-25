// ==========================================
// Mini-game extended type definitions
// (types local to data layer, not in events.ts)
// ==========================================

// --- Document Writing ---

export interface DocWritingBlank {
  context: string       // Text before the blank
  options: string[]     // 4 choices
  correctIndex: number  // Which is correct (0-based)
  explanation: string   // Why this is correct
}

export interface DocWritingData {
  title: string         // Document title
  scenario: string      // What you're writing
  blanks: DocWritingBlank[]
}

// --- Toast Order ---

export interface ToastPerson {
  name: string
  rank: number    // Higher = more senior
  title: string
}

export interface ToastScenario {
  scenarioName: string
  description: string
  people: ToastPerson[]
}

// --- Proofreading ---

export interface ProofreadError {
  sentence: string      // Full sentence with error
  errorWord: string     // The wrong word/phrase
  correctWord: string   // What it should be
  explanation: string
}

export interface ProofreadSet {
  title: string
  scenario: string
  errors: ProofreadError[]
}

// --- Seating Arrangement ---

export interface SeatPerson {
  name: string
  rank: number
  title: string
}

export interface SeatingScenarioData {
  scenarioName: string
  scenario: string
  people: SeatPerson[]
  seatCount: number
  hostSeatIndex: number
}
