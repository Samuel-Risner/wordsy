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

  const addGuess = (g: string) => {
    dataManager.addGuess(g);
    if (g.toUpperCase() === game.word.toUpperCase()) return gameEnd(true);
    if (guessPos === guesses.length - 1) return gameEnd(false);

    setGuesses(() => {
      const n = [];
      guesses.forEach((v) => n.push(v));
      n[guessPos] = g;
      return n;
    });

    setGuessPos(guessPos + 1);
  }

  return (
    <>
      { guesses.map((guess, index) => (
        <InputWord
          wordToGuess={ game.word }
          guess={ guess }
          active={ index === guessPos }
          addGuess={ addGuess }
          key={ index }
        ></InputWord> 
      ))}
    </>
  );
}

export default Game;