import { useState } from "react";
import type DataManager from "../../dataManager";
import type { T_SelectGameModeFunction } from "../../types";
import CONSTANTS from "../../constants";
import STYLES from "./style";

function Custom({ dataManager, language, selectFunction }: {
  dataManager: DataManager,
  language: string,
  selectFunction: T_SelectGameModeFunction
}) {
  const [wordLength, setWordLength] = useState<number | null>(null);
  const [amountGuesses, setAmountGuesses] = useState<number | null>(null);
  
  return (
    <button
      disabled={ wordLength === null || amountGuesses === null}
      className={ STYLES.tile }
      onClick={ () => selectFunction(wordLength as number, amountGuesses as number, language) }
    >
      <div className={ STYLES.infoText }>Custom</div>

      <div className={ `${STYLES.mainText} flex flex-row items-center m-3` }>
        <select
          className={ `${CONSTANTS.STYLE.BG.neutral}` }
          onChange={ (e) => setWordLength(Number.parseInt(e.target.value) || null) }
          onClick={ (e) => e.stopPropagation() }
        >
          { [null, ...dataManager.getWordLengthsForLanguage(language)].map((wordLength, index) => 
            <option
              onClick={ (e) => e.stopPropagation() }
              key={ index }
            >{ wordLength }</option>
          ) }
        </select>
        <div className="m-auto">x</div>
        <select
          className={ `${CONSTANTS.STYLE.BG.neutral}` }
          onChange={ (e) => setAmountGuesses(Number.parseInt(e.target.value) || null) }
          onClick={ (e) => e.stopPropagation() }
        >
          { [null, ...CONSTANTS.SELECT.AVAILABLE_GUESS_OPTIONS].map((amountGuesses, index) => 
            <option
              onClick={ (e) => e.preventDefault() }
              key={ index }
            >{ amountGuesses }</option>
          ) }
        </select>
      </div>
      <div className={ STYLES.infoText }>Word length: {wordLength}</div>
      <div className={ STYLES.infoText }>Amount guesses: {amountGuesses}</div>
    </button>
  );
}

export default Custom;