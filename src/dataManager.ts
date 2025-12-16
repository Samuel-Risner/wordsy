/**
 * Data to save:
 * 
 *  > game
 *    - word to guess
 *    - amount of available guesses
 *    - guesses (csv)
 *    - language
 *  > settings
 *    - (il) initial language
 */

import CONSTANTS from "./constants";
import type { T_DB_PROCESSED, T_Game } from "./types";

class DataManager {

    private game: T_Game | null = null;
    private DB: T_DB_PROCESSED = new Map();
    private language: string | null = null;

    constructor() {
        this.loadLanguage();
        this.loadGame();
    }

    //
    // - Local storage interaction (getting, setting and removing)
    //

    private saveGameData(): void {
        if (this.game === null) return;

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

    private loadGame(): void {
        const w = this.getWordToGuessFromLS();
        const a = this.getAmountAvailableGuessesFromLS();
        const g = this.getGuessesFromLS();
        const l = this.getLanguageFromLS();
        
        if (w === null || a === null || g === null || l === null) return;
        
        this.game = {
            word: w,
            amountGuesses: a,
            guesses: g,
            language: l,
            finished: false
        }
    }

    private loadLanguage(): void {
        const l = localStorage.getItem(CONSTANTS.LS_KEYS.SETTINGS.LANGUAGE);
        if (l === null) return;
        // if (this.DB.get(l) === undefined) return;

        this.language = l;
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

        this.game = {
            word: word,
            amountGuesses: amountGuesses,
            guesses: [],
            language: language,
            finished: false
        }
    
        this.saveGameData();
    }

    playAgain(): void {
        this.newGame(this.game!.word.length, this.game!.amountGuesses, this.game!.language);
    }

    addGuess(guess: string): boolean {
        if (!this.DB.get(this.game!.language)!.get(this.game!.word.length)!.includes(guess)) return false;
        this.game!.guesses.push(guess);
        this.saveGameData();
        return true;
    }

    getSavedGame(): T_Game | null {
        return this.game;
    }

    finishGame(): void {
        this.game!.finished = true;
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