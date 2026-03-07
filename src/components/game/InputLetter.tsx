import React, { useEffect, useRef } from "react";
import CONSTANTS from "../../constants";

/**
 * Takes the new input and returns the newly added letter
 * @param previousLetter the previous value
 * @param newValue the newly inputted value
 * @returns the newly added letter
 */
function getNewestLetter(previousLetter: string, newValue: string): string {
  if (newValue.length < 2) return newValue;

  if (newValue.at(-1) === previousLetter) return newValue.at(0) as string;;
  if (newValue.at(0) === previousLetter) return newValue.at(-1) as string;

  return newValue;
}

function InputLetter({ letter, active, focused, index, addLetter, bgColor }: {
  letter: string,
  active: boolean,
  focused: boolean,
  index: number,
  addLetter: (letter: string | null, index: number, e: null | React.KeyboardEvent) => void,
  bgColor: string
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (focused) ref.current?.focus(); }, [focused]);

  return (
    <input
      ref={ ref }
      type="text"
      maxLength={ 2 } // allows the input to be changed without having to delete it
      value={ letter }
      onChange={ (e) => addLetter(getNewestLetter(letter.toUpperCase(), e.target.value.toUpperCase()), index, null) }
      onKeyDown={ (e) => addLetter(letter, index, e) }
      onSelect={ () => addLetter(null, index, null) }
      className={ `${bgColor} ${CONSTANTS.STYLE.LETTER.size} m-1 text-center` }
      disabled={ !active }
    ></input>
  );
}

export default InputLetter;