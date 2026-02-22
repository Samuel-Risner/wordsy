import type { T_GameMode } from "./types";

const WORD_VALID_CHARS_LOWER_CASE = "abcdefghijklmnopqrstuvwxyzäöü";

const CONSTANTS = {
    LS_KEYS: {
        GAME: {
            WORD_TO_GUESS: "__game__word_ti_guess",
            AMOUNT_AVAILABLE_GUESSES: "__game_amount_available_guesses",
            GUESSES: "__game_guesses",
            LANGUAGE: "__game_language"
        },
        SETTINGS: {
            LANGUAGE: "__settings_language"
        }
    },
    GAME: {
        WORD_VALID_CHARS: WORD_VALID_CHARS_LOWER_CASE + WORD_VALID_CHARS_LOWER_CASE.toUpperCase(),
        GAME_MODES: [
            { wordLength: 5, amountGuesses: 6, name: "Classic" }
        ] as T_GameMode[]
    },
    SELECT: {
        AVAILABLE_GUESS_OPTIONS: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
    },
    STYLE: {
        LETTER: {
            size: "size-8",
            bg_neutral: "bg-gray-200 dark:bg-gray-700",
            bg_exists: "bg-orange-200 dark:bg-amber-700",
            bg_correctPos: "bg-green-200 dark:bg-green-700",
        },
        MODE_TILE: {
            W: "w-24",
            H: "h-24"
        },
        BG: {
            neutral: "bg-gray-200 dark:bg-gray-700",
            selectedByDisabled: "disabled:bg-white dark:disabled:bg-gray-800"
        }
    }
}

export default CONSTANTS;