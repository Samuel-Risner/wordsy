/**
 * Data to save:
 * 
 *  > Last Game
 *    - word to guess
 *    - amount of available guesses
 *    - guesses (csv)
 */

import CONSTANTS from "./constants";

type T_Game = {
    w: string,
    a: number,
    g: string[]
}

class DataManager {

    private game: T_Game | null = null;

    constructor() {
        this.loadGame();
    }

    private saveGame(): boolean {
        if (this.game === null) return false;

        localStorage.setItem(CONSTANTS.LS_KEYS.GAME.WORD_TO_GUESS, this.game.w);
        localStorage.setItem(CONSTANTS.LS_KEYS.GAME.AMOUNT_AVAILABLE_GUESSES, String(this.game.a));
        localStorage.setItem(CONSTANTS.LS_KEYS.GAME.GUESSES, this.game.g.join(","));

        return true;
    }

    private loadGame(): boolean {
        const w = this.getWordToGuess();
        const a = this.getAmountAvailableGuesses();
        const g = this.getGuesses();
        
        if (w === null || a === null || g === null) return false;
        
        this.game = {
            w: w,
            a: a,
            g: g
        }

        return true;
    }
    
    private getWordToGuess(): null | string {
        return localStorage.getItem(CONSTANTS.LS_KEYS.GAME.WORD_TO_GUESS);
    }
    
    private getAmountAvailableGuesses(): null | number {
        const a = localStorage.getItem(CONSTANTS.LS_KEYS.GAME.AMOUNT_AVAILABLE_GUESSES);
        if (a === null) return null;
        
        const n = Number.parseInt(a);
        if (Number.isNaN(n) || n < 1) return null;
        
        return n;
    }
    
    private getGuesses(): null | string[] {
        const g = localStorage.getItem(CONSTANTS.LS_KEYS.GAME.GUESSES);
        if (g === null) return null;
        
        const guesses = g.split(",");
        
        for (const word of guesses) {
            for (const letter of word) {
                if (!CONSTANTS.WORD_VALID_CHARS.includes(letter)) return null;
            }
        }
        
        return guesses;
    }

    newGame(word: string, amountGuesses: number): void {
        this.game = {
            w: word,
            a: amountGuesses,
            g: []
        }
    
        this.saveGame();
    }

    addGuess(guess: string): boolean {
        if (this.game === null) return false;

        this.game.g.push(guess);
        this.saveGame();

        return true;
    }
}

export default DataManager;