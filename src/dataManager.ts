import CONSTANTS from "./constants";
import type { T_BG_INDEX, T_DB_PROCESSED, T_Game } from "./types";

function createMatchDataAllLettersMap(): Map<string, T_BG_INDEX> {
    const m = new Map();
    CONSTANTS.GAME.WORD_VALID_CHARS.split("").forEach(c => m.set(c, 0));
    return m;
}

function createMatchDataArray(wordLength: number, amountGuesses: number): [string, T_BG_INDEX][][] {
    const arr: [string, T_BG_INDEX][][] = [];

    for (let g = 0; g < amountGuesses; g++) {
        const subArr: [string, T_BG_INDEX][] = [];

        for (let l = 0; l < wordLength; l++) {
            subArr.push(["", 0]);
        }

        arr.push(subArr);
    }

    return arr;
}

/**
 * 
 * @param map 
 * @param arr 
 * @param guessPosition 
 * @param wordToGuess 
 * @param letters should exist in DB (no check in this function)
 */
function updateData(map: Map<string, number>, arr: [string, T_BG_INDEX][][], guessPosition: number, wordToGuess: string, letters: string[]) {
    const wordChangeable: string[] = wordToGuess.split("");
    const lettersChangeable: string[] = [...letters];

    // letter is in the correct position
    for (let i = 0; i < letters.length; i++) {
        const letterGuess = lettersChangeable[i];
        const letterReal = wordChangeable[i];

        if (letterGuess === letterReal) {
            lettersChangeable[i] = "";
            wordChangeable[i] = "";

            map.set(letterGuess, 3);
            arr[guessPosition][i] = [letterGuess, 3];
        }
    }

    // letter exists in word but isn't in the right position
    for (let i = 0; i < letters.length; i++) {
        const letterGuess = lettersChangeable[i];

        // letter is already in the right position
        if (letterGuess === "") continue;

        for (let j = 0; j < letters.length; j++) {
            const letterReal = wordChangeable[j];

            // letter already checked
            if (letterReal === "") continue;

            if (letterGuess === letterReal) {
                lettersChangeable[i] = "";
                wordChangeable[j] = "";

                // the letter on the keyboard will be marked only if it isn't already in the right position
                if ((map.get(letterGuess) || 0) < 3) map.set(letterGuess, 2);
                arr[guessPosition][i] = [letterGuess, 2];

                break;
            }
        }
    }

    // letter does not occur in word
    for (let i = 0; i < letters.length; i++) {
        const letterGuess = lettersChangeable[i];

        // letter already checked
        if (letterGuess === "") continue;

        // the letter on the keyboard will be marked only if it isn't already in the right position or not in the word
        if ((map.get(letterGuess) || 0) < 2) map.set(letterGuess, 1);
        arr[guessPosition][i] = [letterGuess, 1];
    }

}

class DataManager {

    private game: T_Game;
    private DB: T_DB_PROCESSED = new Map();
    private language: string;

    constructor() {
        this.game = this.getGameFromLS() || {
            word: "olive",
            amountGuesses: 6,
            guesses: [],
            language: "de",
            finished: false,
            matchDataAllLetters: createMatchDataAllLettersMap(),
            matchData: []
        };
        this.language = localStorage.getItem(CONSTANTS.LS_KEYS.SETTINGS.LANGUAGE) || "de";
    }

    //
    // - initialization functions
    //

    private getGameFromLS(): T_Game | null {
        const w = this.getWordToGuessFromLS();
        const a = this.getAmountAvailableGuessesFromLS();
        const g = this.getGuessesFromLS();
        const l = this.getLanguageFromLS();
        
        if (w === null || a === null || g === null || l === null) return null;
        
        return {
            word: w,
            amountGuesses: a,
            guesses: g,
            language: l,
            finished: false,
            matchDataAllLetters: createMatchDataAllLettersMap(),
            matchData: createMatchDataArray(w.length, a)
        }
    }
    
    private getWordToGuessFromLS(): null | string {
        return localStorage.getItem(CONSTANTS.LS_KEYS.GAME.WORD_TO_GUESS);
    }
    
    private getAmountAvailableGuessesFromLS(): null | number {
        const a = localStorage.getItem(CONSTANTS.LS_KEYS.GAME.AMOUNT_AVAILABLE_GUESSES);
        if (a === null) return null;
        
        const n = Number.parseInt(a);
        if (Number.isNaN(n) || n < 1) return null;
        
        return n;
    }
    
    private getGuessesFromLS(): null | string[] {
        const guessesCSV = localStorage.getItem(CONSTANTS.LS_KEYS.GAME.GUESSES);
        if (guessesCSV === null) return null;

        const guessesList = guessesCSV.split(",");
        if (guessesList[0] === "") return [];

        return guessesList;
    }

    private getLanguageFromLS(): null | string {
        const l = localStorage.getItem(CONSTANTS.LS_KEYS.GAME.LANGUAGE);

        if (l === null) return null;
        if (this.DB.get(l) === null) return null;

        return l;
    }

    //
    // - Local storage interaction (getting, setting and removing)
    //

    private saveGameData(): void {
        if (this.game.finished) return;

        localStorage.setItem(CONSTANTS.LS_KEYS.GAME.WORD_TO_GUESS, this.game.word);
        localStorage.setItem(CONSTANTS.LS_KEYS.GAME.AMOUNT_AVAILABLE_GUESSES, String(this.game.amountGuesses));
        localStorage.setItem(CONSTANTS.LS_KEYS.GAME.GUESSES, this.game.guesses.join(","));
        localStorage.setItem(CONSTANTS.LS_KEYS.GAME.LANGUAGE, this.game.language);
    }
    
    private saveSettings(): void {
        localStorage.setItem(CONSTANTS.LS_KEYS.SETTINGS.LANGUAGE, this.language!);
    }

    private deleteGameData(): void {
        localStorage.removeItem(CONSTANTS.LS_KEYS.GAME.WORD_TO_GUESS);
        localStorage.removeItem(CONSTANTS.LS_KEYS.GAME.AMOUNT_AVAILABLE_GUESSES);
        localStorage.removeItem(CONSTANTS.LS_KEYS.GAME.GUESSES);
        localStorage.removeItem(CONSTANTS.LS_KEYS.GAME.LANGUAGE);
    }

    //
    // - DB initialization
    //

    add_DB_part(language: string, wordLength: number, data: string[]): void {
        if (!this.DB.has(language)) this.DB.set(language, new Map());
        this.DB.get(language)?.set(wordLength, data);
        if (this.language === null) {
            this.language = language;
            this.saveSettings();
        }
    }

    //
    // - game
    //

    newGame(wordLength: number, amountGuesses: number, language: string): void {
        const possibleWords = this.DB.get(language)!.get(wordLength)!;
        const word = possibleWords[Math.floor(Math.random() * possibleWords.length)];

        console.log(word);

        this.game = {
            word: word,
            amountGuesses: amountGuesses,
            guesses: [],
            language: language,
            finished: false,
            matchDataAllLetters: createMatchDataAllLettersMap(),
            matchData: createMatchDataArray(wordLength, amountGuesses)
        }
    
        this.saveGameData();
    }

    playAgain(): void {
        this.newGame(this.game.word.length, this.game.amountGuesses, this.game.language);
    }

    addGuess(guess: string): boolean {
        if (!this.DB.get(this.game.language)!.get(this.game.word.length)!.includes(guess)) return false;
        
        updateData(this.game.matchDataAllLetters, this.game.matchData, this.game.guesses.length, this.game.word, guess.split(""));

        this.game.guesses.push(guess);
        this.saveGameData();

        return true;
    }

    getSavedGame(): T_Game | null {
        return this.game;
    }

    finishGame(): void {
        this.game.finished = true;
        this.deleteGameData();
    }

    //
    // - selecting game
    //

    getWordLengthsForLanguage(l: string): number[] {
        const languageData = this.DB.get(l);
        if (languageData === undefined) return [];
        return [...languageData.keys()];
    }

    getLanguage(): string {
        return this.language!;
    }

    getLanguages(): string[] {
        return [...this.DB.keys()];
    }

    wordLengthExistsForLanguage(len: number, l: string): boolean {
        const lanData = this.DB.get(l);
        if (lanData === undefined) return false;
        return lanData.has(len);
    }

    setLanguage(language: string): void {
        if (!this.DB.has(language)) return;
        this.language = language;
        this.saveSettings();
    }
}

export default DataManager;