import { useEffect, useState } from "react";
import type DataManager from "../dataManager";
import type { T_DB_JSON } from "../types";

function LoadData({ dataManager, stopLoading }: {
  dataManager: DataManager,
  stopLoading: () => void
}) {
  const [DB, set_DB] = useState<T_DB_JSON | null>(null);
  const [DB_index, set_DB_index] = useState<[number, number]>([0, 0])

  useEffect(() => {
    if (DB === null) fetch("./db.json").then((res) => res.json()).then((d: T_DB_JSON) => {
      set_DB(d);
      set_DB_index([0, 0]);
    });
  });
  
  useEffect(() => {
    if (DB === null) return;

    const language = DB[DB_index[0]].language;
    const dataList = DB[DB_index[0]].data;
    const data = dataList[DB_index[1]];
  
    fetch(data.url).then((res) => res.text()).then((doc) => {
      const lines = doc.split("\n");
      const words: string[] = [];
      lines.forEach((l) => {
        if (l !== "" && l !== "\n") words.push(l.trim().toUpperCase());
      });

      dataManager.add_DB_part(language, data.wordLength, words);
      
      // increase index
      if (DB_index[1] === dataList.length - 1) {
        if (DB_index[0] === DB.length - 1) {
          stopLoading();
        } else {
          set_DB_index([DB_index[0] + 1, 0]);
        }
      } else {
        set_DB_index([DB_index[0], DB_index[1] + 1]);
      }
    });    
  }, [DB_index]);

  return (
    <>
      #FETCH  
    </>
  );
}

export default LoadData;