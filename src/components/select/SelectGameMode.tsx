import { useState } from "react";
import type DataManager from "../../dataManager";
import type { T_SelectGameModeFunction } from "../../types";
import Continue from "./Continue";
import Custom from "./Custom";
import PreSet from "./PreSet";
import CONSTANTS from "../../constants";

function SelectGameMode({ selectFunction, dataManager }: {
  selectFunction: T_SelectGameModeFunction,
  dataManager: DataManager
}) {
  const [language, setLanguage] = useState<string>(dataManager.getLanguage());

  return (
    <div className="flex flex-col gap-4 items-center p-4">
      <Continue
        dataManager={ dataManager }
        selectFunction={ selectFunction }
      ></Continue>

      <div className={ `${CONSTANTS.STYLE.BG.neutral} flex flex-row gap-2 p-2 w-fit` }>{ dataManager.getLanguages().map((lan, index) => 
        <button
          disabled={ lan === language }
          onClick={ () => {
            setLanguage(lan);
            dataManager.setLanguage(lan);
          } }
          key={ index }
          className={ `${CONSTANTS.STYLE.BG.selectedByDisabled} px-2 py-1` }
        >{ lan }</button>
      )}</div>

      <PreSet
        dataManager={ dataManager }
        language={ language }
        selectFunction={ selectFunction }
      ></PreSet>

      <Custom
        dataManager={ dataManager }
        language={ language }
        selectFunction={ selectFunction }
      ></Custom>
    </div>
  );
}

export default SelectGameMode;