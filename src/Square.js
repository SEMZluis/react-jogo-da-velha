export default function Square(props) {
  return (
    <button className="square" onClick={props.onSquareClick} style={props.style}> 
      {props.value}
    </button>
  );
}
