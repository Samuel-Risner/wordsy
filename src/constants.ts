import type { T_GameMode } from "./types";

const CONSTANTS = {
    LS_KEYS: {
        GAME: {
            WORD_TO_GUESS: "__game__word_ti_guess",
            AMOUNT_AVAILABLE_GUESSES: "__game_amount_available_guesses",
            GUESSES: "__game_guesses",
            LANGUAGE: "__game_language"
        },
        SETTINGS: {
            INITIAL_LANGUAGE: "___settings_initial_language"
        }
    },
    GAME: {
        WORD_VALID_CHARS: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",
        GAME_MODES: [
            { wordLength: 5, amountGuesses: 6, name: "Classic" }
        ] as T_GameMode[]
    },
    SELECT: {
        AVAILABLE_GUESS_OPTIONS: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
    }
}

export default CONSTANTS;