import type DataManager from "../../dataManager";
import type { T_SelectGameModeFunction } from "../../types";
import STYLES from "./style";

function Continue({ dataManager, selectFunction }: {
  dataManager: DataManager,
  selectFunction: T_SelectGameModeFunction
}) {
  const game = dataManager.getSavedGame();
  if (game === null || game.finished) return <></>;

  return (
    <button
      onClick={ () => selectFunction(game.word.length, game.amountGuesses, game.language, { word: game.word, guesses: game.guesses }) }
      className={ STYLES.tile }
    >
      <div className={ STYLES.infoText }>Continue</div>
      <div className={ STYLES.mainText }>{ game.word.length }x{ game.amountGuesses - game.guesses.length }/{ game.amountGuesses }</div>
      <div className={ STYLES.infoText }>Word length: { game.word.length }</div>
      <div className={ STYLES.infoText }>Remaining guesses: { game.amountGuesses - game.guesses.length }/{ game.amountGuesses }</div>
      <div className={ STYLES.infoText }>Language: { game.language }</div>
    </button>
  );
}

export default Continue;