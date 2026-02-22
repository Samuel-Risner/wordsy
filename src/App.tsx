import { useState } from "react";
import SelectGameMode from "./components/select/SelectGameMode";
import type { T_SelectGameModeFunction } from "./types";
import Game from "./components/game/Game";
import type DataManager from "./dataManager";
import PostGame from "./components/PostGame";
import LoadData from "./components/LoadData";

type T_State = "loading" | "select" | "inGame" | "continueGame" | "postGameVictory" | "postGameDefeat";

function App({ dataManager }: { dataManager: DataManager}) {
  const [state, setState] = useState<T_State>("loading");

  const stopLoading = () => {
    setState("select");
  }

  const selectFunction: T_SelectGameModeFunction = (wordLength, amountGuesses, language, continueGame) => {
    // new game
    if (continueGame === undefined) {
      dataManager.newGame(wordLength, amountGuesses, language);
      setState("inGame");

    // continue game
    } else {
      setState("continueGame")
    }
  }

  const gameEnd = (victory: boolean) => {
    dataManager.finishGame();
    setState(victory? "postGameVictory" : "postGameDefeat")
  }

  const backToSelect = () => {
    setState("select");
  }

  const playAgain = () => {
    dataManager.playAgain();
    setState("inGame");
  }
  
  if (state === "loading") return (
    <LoadData
      dataManager={ dataManager }
      stopLoading={ stopLoading }
    ></LoadData>

  ); else if (state === "select") return (
    <SelectGameMode
      selectFunction={ selectFunction }
      dataManager={ dataManager }
    ></SelectGameMode>

  ); else if (state === "inGame" || state === "continueGame") return (
    <Game
      dataManager={ dataManager }
      gameEnd={ gameEnd }
      continueGame={ state === "continueGame" }
      backToSelect={ backToSelect }
    ></Game>

  ); else if (state === "postGameVictory" || state === "postGameDefeat") return (
    <PostGame
      victory={ state === "postGameVictory" }
      backToSelect={ backToSelect }
      playAgain={ playAgain }
      mode={ "classic" }
      dataManager={ dataManager }
    ></PostGame>
  );
}

export default App;