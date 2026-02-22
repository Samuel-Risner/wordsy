import React, { useEffect, useState } from "react";
import InputLetter from "./InputLetter";
import CONSTANTS from "../../constants";

function createLettersList(guess: string | null, length: number): string[] {
  if (guess === null) {
    console.log(guess);
    console.log(length);
    console.log(new Array(length).fill(""));
    return new Array(length).fill("");
  } else {
    return guess.split("");
  }
}

function createFocusList(length: number, active: boolean): boolean[] {
  const a = new Array(length).fill(false);
  a[0] = active;
  return a;
}

function calcBgColorList(letters: string[], wordToGuess: string): string[] {
  const wordChangeable = wordToGuess.split("");
  const lettersChangeable = [...letters];
  const bgColorList = new Array(wordToGuess.length).fill("bg-gray-200");

  // correct position
  for (let i = 0; i < letters.length; i++) {
    if (lettersChangeable[i].toLocaleUpperCase() === wordChangeable[i].toLocaleUpperCase()) {
      lettersChangeable[i] = "";
      wordChangeable[i] = "";
      bgColorList[i] = "bg-green-200";
    }
  }

  // exists
  for (let i = 0; i < letters.length; i++) {
    if (lettersChangeable[i] !== "") {
      for (let j = 0; j < letters.length; j++) {
        if (wordChangeable[j].toUpperCase() === lettersChangeable[i].toUpperCase()) {
          wordChangeable[j] = "";
          bgColorList[i] = "bg-orange-200";
          break;
        }
      }
    }
  }
  return bgColorList;
}

function InputWord({ wordToGuess, guess, active, addGuess }: {
  wordToGuess: string,
  guess: string | null,
  active: boolean,
  addGuess: (g: string) => boolean 
}) {
  const [letterList, setLetterList] = useState<string[]>(createLettersList(guess, wordToGuess.length));
  const [focusList, setFocusList] = useState<boolean[]>(createFocusList(wordToGuess.length, active));
  const [bgColorList, setBgColorList] = useState<string[]>(
    (!active && guess !== null)?
      calcBgColorList(letterList, wordToGuess) :
      new Array(wordToGuess.length).fill("bg-gray-200")
  );

  useEffect(() => { setFocusList(createFocusList(wordToGuess.length, active)); }, [active]);

  const update = (letter: string, index: number, e: null | React.KeyboardEvent) => {
    let direction: 0 | 1 = 1;

    // input letter mode
    if (e === null) {
      if (letter !== "") {
        if (letter.length > 1)
          // check if the first or the last letter of the input was changed
          letterList.at(0) === letter.at(0)
            ? letter = letter.at(-1) as string
            : letter = letter.at(0) as string;
        if (!CONSTANTS.GAME.WORD_VALID_CHARS.includes(letter)) letter = "";
      }

      if (letter === "") direction = 0;

      setLetterList(prev => {
        const updated = [...prev];
        updated[index] = letter;
        return updated;
      });

    // key pressed mode
    } else {
      if (!active) return; // sometimes even fires when input element disabled

      if (e.key === "Enter") {
        if (!letterList.includes("")) {
          if (!addGuess(letterList.join(""))) { // word does not exist
            setLetterList(createLettersList(null, wordToGuess.length));
            setFocusList(createFocusList(wordToGuess.length, true));
            setBgColorList(calcBgColorList([], wordToGuess));
            return;
          }
          setBgColorList(calcBgColorList(letterList, wordToGuess));
        }
      } else if (e.key === "Backspace") {
        direction = 0;
      } else {
        return;
      }
    }

    setFocusList(() => {
      const next = new Array(wordToGuess.length).fill(false);
      if (next[index + direction] !== undefined) {
        next[index + direction] = true;
      }
      return next;
    });
  }

  return (
    <div>
      { letterList.map((l, index) => (
        <InputLetter
          letter={ l }
          active={ active }
          index={ index }
          focused={ focusList[index] }
          update={ update }
          bgColor={ bgColorList[index] }
          key={ index }
        ></InputLetter>
      ))}
    </div>
  );
}

export default InputWord;