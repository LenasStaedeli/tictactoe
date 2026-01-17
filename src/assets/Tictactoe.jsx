import {useEffect, useState} from "react";

export default function Tictactoe (){
    const [board, setBoard] = useState(Array(9).fill(""))
    const [turn, setTurn] = useState("X")
    const winnerBoard = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [6, 4, 2]]
const [winnertext, setWinnertext] = useState(turn + " ist am Zug")
    const [end, setEnd] = useState(false)

    function onClick(idx){
        if (end)return;
        if (board[idx] === ""){
            let newboard = [...board]
            newboard[idx] = turn
            setBoard(newboard)
            setTurn(turn === "X" ? "O" : "X")
        }
    }

    useEffect(() => {
        setWinnertext(turn + " Ist am Zug")
        checkWinner()
    }, [turn]);

    function checkWinner(){
        winnerBoard.map((value, index) =>{
            if(board[value[0]] !== "" && board[value[0]] === board[value[1]] && board[value[1]] === board[value[2]]){
                setWinnertext(board[value[0]] + " hat gewonnen")
                setEnd(true)
            }
        })
    }

    return(
        <div className={"Buttons-container"}>
            <div className={"Buttons"}>
                {board.map((value, index) => (
                    <button className={"button"} key={index} onClick={() => onClick(index)}>{board[index]}</button>
                ))}
            </div>
            <div className={"Winnertext"}>
                <p>{winnertext}</p>
            </div>
        </div>

    )
}