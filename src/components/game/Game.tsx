import { useState } from "react";
import type DataManager from "../../dataManager";
import type { T_Game } from "../../types";
import Keyboard from "./Keyboard";
import CONSTANTS from "../../constants";
import InputLetter from "./InputLetter";

function Game({ dataManager, gameEnd, continueGame, backToSelect }: {
  dataManager: DataManager,
  gameEnd: (victory: boolean) => void,
  continueGame: boolean,
  backToSelect: () => void
}) {
  const game = dataManager.getSavedGame() as T_Game;

  const [guessPos, setGuessPos] = useState<number>(
    continueGame? game.guesses.length : 0
  );
  const [letters, setLetters] = useState<string[]>(new Array(game.word.length).fill(""));
  const [letterPos, setLetterPos] = useState<number>(0);

  /**
   * 
   * @param letter 
   * @param index 
   * @param e 
   * @returns if letter was added or not
   */
  const addLetter = (letter: string | null, index: number | null, e: null | React.KeyboardEvent): boolean => {
    console.log(letter, index, e?.key);

    // arrow or backspace (not letter input)
    if (e !== null && index !== null && letter !== null) {

      // move left
      if (e.key === "ArrowLeft") {
        if (index > -1) {
          setLetterPos(index - 1);
        }
        
      // move right
      } else if (e.key === "ArrowRight") {
        if (index < game.word.length) {
          setLetterPos(index + 1);
        }
        
      } else if (e.key === "Backspace") {

        // move left (backspace pressed on no letter)
        if (letter === "") {
          if (index > -1) {
            // setLetterPos(index - 1);
          }

        // delete letter
        } else {
          letters[index] = "";
          // dataManager.addGuess(letters.join(""));
          setLetters([...letters]);
        }
      }
      
      return false;
    }

    // enter letter
    if (e === null && letter !== null) {
      // input (letter) to long > crop it
      if (letter.length > 1) letter = letter.at(-1) as string;
    
      // invalid letter
      if (!CONSTANTS.GAME.WORD_VALID_CHARS.includes(letter)) return false;
    
      // if input came from site keyboard
      if (index === null) index = letterPos;
    
      // enter letter
      letters[index] = letter;
    
      // check if word is completed
      if (!letters.includes("")) {
        const word: string = letters.join("");
    
        // win game (word matches)
        if (word === game.word) {
          gameEnd(true);
          return true;
        }
    
        // lose game (out of guesses)
        if (guessPos >= game.amountGuesses - 1) {
          gameEnd(false);
          return true;
        }
    
        // word does not exist
        if (!dataManager.addGuess(word)) {
          setLetterPos(0);
          setLetters(new Array(game.word.length).fill(""));
    
          console.info("word does not exist in database");
          return false;
        }
    
        // word exists
        setLetters(new Array(game.word.length).fill(""));
        setLetterPos(0);
        setGuessPos(guessPos + 1);
        return true;
      }
    
      // letter added > update view
      // setLetters([...letters]);
      // letter added > next pos
      setLetterPos(index + 1);
    
      return true;
    }

    if (letter === null && e === null && index !== null) {
      setLetterPos(index);
      return false;
    }

    return false;
  }

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center">
      <div className="flex flex-row w-30 relative">
        <button onClick={ backToSelect }>back</button>
        <div className="absolute right-0">{ game.language }</div>
      </div>

      <div className="m-10">
        { game.matchData.map(
          (arr, indexWord) => (
            <div
              className="flex flex-row"
              key={ indexWord }
            >
              { arr.map(
                (data, indexLetter) => (
                  <InputLetter
                    active={ indexWord === guessPos }
                    addLetter={ addLetter }
                    bgColor={ CONSTANTS.STYLE.LETTER.BG_LIST[data[1]] }
                    focused={ indexWord === guessPos && indexLetter === letterPos }
                    index={ indexLetter }
                    letter={ indexWord === guessPos? letters[indexLetter] : data[0] }
                    key={ indexLetter }
                  ></InputLetter>
                )
              )}
            </div>
          )
        )}
      </div>
    
      <Keyboard
        addLetter={ (x: string) => { addLetter(x, null, null); } }
        letterData={ game.matchDataAllLetters }
      ></Keyboard>
    </div>
  );
}

export default Game;