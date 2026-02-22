import CONSTANTS from "../../constants";

const LINES = [
  "QWERTZUIOPÜ".split(""),
  "ASDFGHJKLÖÄ".split(""),
  "YXCVBNM".split("")
]

function Keyboard({ addLetter, letterData }: {
  addLetter: (letter: string) => void,
  letterData: Map<string, number>
}) {
  return (
    <div className="flex flex-col items-center">
      { LINES.map((line, indexLine) => (
        <div className="flex flex-row" key={ indexLine }>
          { line.map((letter, indexLetter) => (
            <button
              className={ `w-6 h-8 m-1 ${CONSTANTS.STYLE.LETTER.BG_LIST[letterData.get(letter) || 0]}`}
              onClick={ () => addLetter(letter) }
              key={ indexLetter }
            >
              { letter }
            </button>
          ))}
        </div>
      )) }
    </div>
  );
}

export default Keyboard;