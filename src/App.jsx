import {useState} from 'react'
function Square({value, onSquareClick}){
  return <button className = "square" onClick={onSquareClick}>{value}</button>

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
    [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}


export default function Board() {
  const [moves,setMoves] = useState(Array(9).fill(null))
  const [isX, setisX] = useState(true)
  const [allMoves, setallMoves] = useState([])
  
  
  function handleClick(index){

    if (moves[index] || calculateWinner(moves)) return
    const newArray = moves.slice()
    newArray[index] = (isX) ? 'X' : 'O'
    setMoves(newArray)
    setisX(!isX)
    const winner = calculateWinner(newArray);

let status = winner
  ? `Winner: ${winner}`
  : `Next player: ${isX ? 'O' : 'X'}`;
    setallMoves([...allMoves,<li key = {allMoves.length} className = "status">{status}</li>])

  }

  return <>
  <div className="board-row">
    <Square value = {moves[0]} onSquareClick = {()=>handleClick(0)}/>
    <Square value = {moves[1]} onSquareClick = {()=>handleClick(1)}/>
    <Square value = {moves[2]} onSquareClick = {()=>handleClick(2)}/>
  </div>
<div className="board-row">
    <Square value = {moves[3]} onSquareClick = {()=>handleClick(3)}/>
    <Square value = {moves[4]} onSquareClick = {()=>handleClick(4)}/>
    <Square value = {moves[5]} onSquareClick = {()=>handleClick(5)}/>
  </div> 
<div className="board-row">
    <Square value = {moves[6]} onSquareClick = {()=>handleClick(6)}/>
    <Square value = {moves[7]} onSquareClick = {()=>handleClick(7)}/>
    <Square value = {moves[8]} onSquareClick = {()=>handleClick(8)}/>
  </div>
  <ul>
    {allMoves}
  </ul>
  </>
}

