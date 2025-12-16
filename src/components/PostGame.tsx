import type DataManager from "../dataManager";
import type { T_Game } from "../types";

function PostGame({ victory, backToSelect, playAgain, mode, dataManager }: {
  victory: boolean,
  backToSelect: () => void,
  playAgain: () => void,
  mode: string,
  dataManager: DataManager
}) {
  const buttonClassName = `w-fit mx-auto p-2 my-2 ${victory? "bg-green-500/50" : "bg-red-700/50"}`;
  const g = dataManager.getSavedGame() as T_Game;

  return (
    <>
      <div className="flex h-dvh w-dvw">
        <div className={ `m-auto w-11/12 h-11/12 justify-center flex flex-col text-center ${victory? "bg-green-300" : "bg-red-500"}` }>
          <div className="text-7xl font-semibold flex grow justify-center items-center">{ victory? "Victory!" : "Defeat!" }</div>
          <div>Word:</div>
          <div className="text-5xl p-2 font-semibold">{ g.word }</div>
          <div>Mode: { mode }</div>
          <div>{ g.word.length } x { g.amountGuesses }</div>
          <button className={ buttonClassName } onClick={ backToSelect }>back to select</button>
          <button className={ buttonClassName } onClick={ playAgain }>play again</button>
        </div>
      </div>
    </>
  );
}

export default PostGame;