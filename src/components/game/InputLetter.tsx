import React, { useEffect, useRef } from "react";
import CONSTANTS from "../../constants";

function InputLetter({ letter, active, focused, index, update, bgColor }: { letter: string, active: boolean, focused: boolean, index: number, update: (letter: string, index: number, e: null | React.KeyboardEvent) => void, bgColor: string }) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => { if (focused) ref.current?.focus(); }, [focused]);

  return (
    <input
      ref={ ref }
      type="text"
      value={ letter }
      onChange={ (e) => update(e.target.value, index, null) }
      onKeyDown={ (e) => update("", index, e) } 
      className={ `${bgColor} ${CONSTANTS.STYLE.LETTER.size} m-1 text-center` }
      disabled={ !active }
    ></input>
  );
}

export default InputLetter;