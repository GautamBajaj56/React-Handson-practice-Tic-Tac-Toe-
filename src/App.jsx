import { useState } from "react";
function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

function Board({value,turn,handleClick}) {
  

  

  return (
    <>
      <div className="board-row">
        <Square value={value[0]} onSquareClick={() => handleClick(0)} />
        <Square value={value[1]} onSquareClick={() => handleClick(1)} />
        <Square value={value[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={value[3]} onSquareClick={() => handleClick(3)} />
        <Square value={value[4]} onSquareClick={() => handleClick(4)} />
        <Square value={value[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={value[6]} onSquareClick={() => handleClick(6)} />
        <Square value={value[7]} onSquareClick={() => handleClick(7)} />
        <Square value={value[8]} onSquareClick={() => handleClick(8)} />
      </div>
      <p>Next move : {turn}</p>
      
    </>
  );
}

export default function Game() {
  const [history, sethistory] = useState([Array(9).fill(null)]);
  const [isX, setisX] = useState(true);
  const [moves,setMoves] = useState([])
  const [turn,setTurn] = useState('X')

  function handleClick(index){
    const prevState = history[history.length - 1].slice()
    let winner = calculateWinner(prevState)

     if (prevState[index] || winner ) return;
     prevState[index] = (isX) ? 'X' : 'O'
     if (prevState[index] === 'X')setTurn('O');
     else setTurn('X');

     setisX(!isX)
     sethistory([...history,prevState])
     winner = calculateWinner(prevState)
     let status = winner
      ? `Winner: ${winner}`
      : `Next player: ${isX ? "O" : "X"}`;
    setMoves([...moves,<li>{status}</li>])


  }
  
  return (
    <>
      <Board value = {history[history.length - 1]} turn = {turn} handleClick = {handleClick}/>
      <button className="undo-redo-button">Undo</button>
      <button className="undo-redo-button">Redo</button>
    </>
  );
}
