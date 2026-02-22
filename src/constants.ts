import type { T_GameMode } from "./types";

const WORD_VALID_CHARS_LOWER_CASE = "QWERTZUIOPÜASDFGHJKLÖÄYXCVBNM";

const GAME_MODES: T_GameMode[] = [
    { wordLength: 5, amountGuesses: 6, name: "Classic" }
]

const LETTER_BG_UNUSED = "bg-gray-200 dark:bg-gray-700";
const LETTER_BG_NOT_INCLUDED = "bg-transparent";
const LETTER_BG_INCLUDED = "bg-orange-200 dark:bg-amber-700";
const LETTER_BG_RIGHT_POS = "bg-green-200 dark:bg-green-700";

const CONSTANTS = {
    LS_KEYS: {
        GAME: {
            WORD_TO_GUESS: "__game_word_to_guess",
            AMOUNT_AVAILABLE_GUESSES: "__game_amount_available_guesses",
            GUESSES: "__game_guesses",
            LANGUAGE: "__game_language"
        },
        SETTINGS: {
            LANGUAGE: "__settings_language"
        }
    },
    GAME: {
        WORD_VALID_CHARS: WORD_VALID_CHARS_LOWER_CASE,
        GAME_MODES: GAME_MODES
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

            BG_UNUSED: LETTER_BG_UNUSED,
            BG_NOT_INCLUDED: LETTER_BG_NOT_INCLUDED,
            BG_INCLUDED: LETTER_BG_INCLUDED,
            BG_RIGHT_POS: LETTER_BG_RIGHT_POS,

            BG_LIST: [
                LETTER_BG_UNUSED,
                LETTER_BG_NOT_INCLUDED,
                LETTER_BG_INCLUDED,
                LETTER_BG_RIGHT_POS
            ]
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