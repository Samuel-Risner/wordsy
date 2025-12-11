import CONSTANTS from "../../constants";
import type DataManager from "../../dataManager";
import type { T_SelectGameModeFunction } from "../../types";
import STYLES from "./style";

function PreSet({ dataManager, language, selectFunction }: {
  dataManager: DataManager,
  language: string,
  selectFunction: T_SelectGameModeFunction
}) {
  return (
    <>
      { CONSTANTS.GAME.GAME_MODES.map((gm, index) => (
        !dataManager.wordLengthExistsForLanguage(gm.wordLength, language)? <></> : <button
          onClick={ () => selectFunction(gm.wordLength, gm.amountGuesses, language) }
          className={ STYLES.tile }
          key={ index }
        >
          <div className={ STYLES.infoText }>{ gm.name }</div>
          <div className={ STYLES.mainText }>{ gm.wordLength }x{ gm.amountGuesses }</div>
          <div className={ STYLES.infoText }>Word length: { gm.wordLength }</div>
          <div className={ STYLES.infoText }>Amount guesses: { gm.wordLength }</div>
        </button>
      )) }
    </>
  );
}

export default PreSet;