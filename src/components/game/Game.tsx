import { useState } from "react";
import type DataManager from "../../dataManager";
import InputWord from "./InputWord";
import type { T_Game } from "../../types";

function getGuesses(previousGuesses: string[], amountGuesses: number): (null | string)[] {
  return [...previousGuesses, ...new Array(amountGuesses - previousGuesses.length).fill(null)];
}

function Game({ dataManager, gameEnd, continueGame }: {
  dataManager: DataManager,
  gameEnd: (victory: boolean) => void,
  continueGame: boolean
}) {
  const game = dataManager.getSavedGame() as T_Game;
  const [guesses, setGuesses] = useState<(string | null)[]>(getGuesses(continueGame? game.guesses : [], game.amountGuesses));
  const [guessPos, setGuessPos] = useState<number>(continueGame? game.guesses.length : 0);

  console.log(game.word);

  const addGuess = (g: string): boolean => {
    if (!dataManager.addGuess(g)) return false; // word does not exist

    if (g.toUpperCase() === game.word.toUpperCase()) {
      gameEnd(true);
      return true;
    }

    if (guessPos === guesses.length - 1) {
      gameEnd(false);
      return true;
    }

    setGuessPos(guessPos + 1);

    setGuesses(() => {
      const n = [];
      guesses.forEach((v) => n.push(v));
      n[guessPos] = g;
      return n;
    });

    return true;
  }

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center">
      { guesses.map((guess, index) => (
        <InputWord
          wordToGuess={ game.word }
          guess={ guess }
          active={ index === guessPos }
          addGuess={ addGuess }
          key={ index }
        ></InputWord> 
      ))}
    </div>
  );
}

export default Game;