import {useState} from 'react'
function Square({value, onSquareClick}){
  return <button className = "square" onClick={onSquareClick}>{value}</button>

}



export default function Board() {
  const [moves,setMoves] = useState(Array(9).fill(null))
  const [isX, setisX] = useState(true)

  function handleClick(index){

    if (moves[index]) return
    const newArray = moves.slice()
    newArray[index] = (isX) ? 'X' : 'O'
    setMoves(newArray)
    setisX(!isX)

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
  </>
}

