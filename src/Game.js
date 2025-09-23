import { useState } from "react";
import Board from './Board.js'

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
    setHistory(nextHistory)
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function handleOrder() {
    setIsAscending(!isAscending)
  }
 
  console.log("currentSquares: "+currentSquares)

  const moves = history.map((squares, move, his) => {
    let description;
    let row = 0;
    let col = 0;
  
    if (move !== 0) {
      let arr = his[move-1]

      for(let i = 0; i < arr.length; i++) {
        if (arr[i] !== squares[i]) {
          if (i < 3) {
            row = 1;
            col = i + 1;
          } else if (i < 6) {
            row = 2;
            col = i - 2;
          } else {
            row = 3;
            col = i - 5;
          }
        }
      }
    }

    description = move > 0 ? 'Go to move #'+move+' ('+row+', '+col+')': 'Go to the game start';

    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    )
  })

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay}/>
      </div>
      <div className="game-info">
        <ul>{!isAscending ? moves.reverse() : moves}</ul>
        <p>You're at move #{currentMove+1}</p>
        <div className="moves-input">
          <label className="switch">
              <input type="checkbox" onClick={handleOrder}></input>
              <span className="slider round"></span>
            </label>
            <span>Change moves order</span>
        </div>
      </div>
    </div>
  )
}