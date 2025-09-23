import Square from './Square.js'
import Row from './Row.js'

export default function Board({xIsNext, squares, onPlay}) {

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) return;
  
    const nextSquares = squares.slice();
    xIsNext ? (nextSquares[i] = "X") : (nextSquares[i] = "O");
    onPlay(nextSquares);
  }

  const style = {
    backgroundColor: "green",
  }

  let squareComponents = [];
  const rowComponents = [];

  for (let i = 0; i < 9; i++) {
    squareComponents.push(<Square key={i} value={squares[i]} onSquareClick={() => handleClick(i)}/>);
  }

  const winnerSquares = calculateWinner(squares);
  let status;
  status = winnerSquares ? "Winner: "+winnerSquares[0] : "Next player: "+(xIsNext ? "X" : "O");

  if (winnerSquares) {
    for (let i = 1; i < 4; i++) {
      let winS = winnerSquares[i];
      squareComponents[winS] = <Square key={winS} value={squares[winS]} onSquareClick={() => handleClick(winS)} style={style}/>;
    }
  }

  for (let i = 0; i < 3; i++) {
    rowComponents.push(
      <Row key={i}>
        {squareComponents.splice(0,3)}
      </Row>
    )
  }

  return (
    <>
      <div className="status">{status}</div>
      {rowComponents}
    </>
  );
}


function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    if (squares[lines[i][0]] && squares[lines[i][0]] === squares[lines[i][1]] && squares[lines[i][0]] === squares[lines[i][2]]) {
      return [squares[lines[i][0]], lines[i][0], lines[i][1], lines[i][2]]
    }
  }

  return null;
}
