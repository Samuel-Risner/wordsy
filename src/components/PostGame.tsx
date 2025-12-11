import type DataManager from "../dataManager";
import type { T_Game } from "../types";

function PostGame({ victory, backToSelect, playAgain, mode, dataManager }: {
  victory: boolean,
  backToSelect: () => void,
  playAgain: () => void,
  mode: string,
  dataManager: DataManager
}) {
  const buttonClassName = `border-4 w-fit mx-auto p-2 my-2 ${victory? "border-green-600" : "border-red-600"}`;
  const g = dataManager.getSavedGame() as T_Game;

  return (
    <>
      <div className="flex h-dvh w-dvw">
        <div className={ `m-auto w-11/12 h-11/12 justify-center flex flex-col text-center ${victory? "bg-green-200" : "bg-red-200"}` }>
          <div className="text-7xl font-semibold pb-22">{ victory? "Victory!" : "Defeat!" }</div>
          <div>{ g.word }</div>
          <div>mode: { mode }</div>
          <div>{ g.word.length } x { g.amountGuesses }</div>
          <button className={ buttonClassName } onClick={ backToSelect }>back to select</button>
          <button className={ buttonClassName } onClick={ playAgain }>play again</button>
        </div>
      </div>
    </>
  );
}

export default PostGame;