import { useState } from 'react'
import './App.css'
import confetti from "canvas-confetti"
import {Square}  from './components/Square'
import {TURNS, WINNER_COMBOS} from "./constants.js"
import { checkWinnerFrom,checkEndGame} from './logic/board.js'
import { WinnerModal } from './components/WinnerModal.jsx'
import { saveGameStorage, resetGameStorage} from './logic/storage/index.js'

function App() {
  const [board, setBoard] = useState(() => {
    console.log('Inicializar estado del board')
    const boardFromStorage = window.localStorage.getItem('board') 
    return boardFromStorage ? JSON.parse(boardFromStorage) : Array(9).fill(null); 
  })
  const [turn, setTurn] = useState(() => {
    const turnFromStorage = window.localStorage.getItem('turn')
    return turnFromStorage ?? TURNS.X
  })
  const [winner, setWinner] = useState(null) // null no hay ganador, false empate, true un ganador


  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setTurn(TURNS.X)
    setWinner(null)

    resetGameStorage();
  }

 

  const updateBoard = (index) => {
    if(board[index] || winner) return
    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard)
    
    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X
    setTurn(newTurn)
    // guardar aqui partida
    saveGameStorage({board: newBoard,turn:newTurn});
    // revisar si hay ganador
    const newWinner = checkWinnerFrom(newBoard)
    if (newWinner){
      confetti()
      setWinner(newWinner)
    }else if (checkEndGame(newBoard)){
      setWinner(false) // ha terminado el juego y tenemos un empate 
    }

  }
  return (
    <main className='board'>
      <h1>Tic tac toe</h1>
      <section className="game">
        {
          board.map((square,index) =>{
            return(
              <Square 
                key={index}
                index={index}
                updateBoard={updateBoard}>
                    {square}
                </Square>
            )
          })
        }
      </section>
      <section className="turn">
        <Square isSelected={turn === TURNS.X}>{TURNS.X}</Square>
        <Square isSelected={turn === TURNS.O}>{TURNS.O}</Square>
      </section>
        <WinnerModal resetGame={resetGame} winner={winner}/>
    </main>
)
}
export default App
