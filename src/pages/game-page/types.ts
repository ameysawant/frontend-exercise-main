export interface Tile {
  id: number;
  image: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameLocationState {
  name?: string;
  board?: string; // "1" | "2" | "3"
}

export interface GameResultState {
  name: string;
  moves: number;
  time: string; // mm:ss
}
