export type T_GameMode = {
    name: string,
    wordLength: number,
    amountGuesses: number
}

export type T_SelectGameModeFunction = (
    wordLength: number,
    amountGuesses: number,
    language: string,
    c?: { guesses: string[], word: string }
) => void;

export type T_DB_JSON = {
    language: string,
    data: {
        wordLength: number,
        url: string
    }[]
}[];

export type T_DB_PROCESSED = Map<string, Map<number, string[]>>;

export type T_BG_INDEX = 0 | 1 | 2 | 3;

export type T_Game = {
    word: string,
    amountGuesses: number,
    guesses: string[],
    language: string,
    finished: boolean,
    matchDataAllLetters: Map<string, T_BG_INDEX>,
    matchData: [string, T_BG_INDEX][][]
}