export interface Player {
  id: number;
  name: string;
  lives: number;
  score: number;
  hints: number;
  mistakes: number;
  guessedLetters: string[];
  isActive: boolean; // If false, player is out of the game (0 lives)
  isWaiting: boolean; // If true, waiting for next round or other player
  roundCompleted: boolean; // If true, finished current word (win or explode)
  keyboardColor: string;
}

export interface WordData {
  word: string;
  hint: string;
}

export enum GameState {
  HOME = 'HOME',
  NAME_INPUT = 'NAME_INPUT',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER'
}

export interface KeyboardTheme {
  bg: string;
  border: string;
  shadow: string;
  hover: string;
}