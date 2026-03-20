import { useState, useEffect } from "react";
import Cell from "./Cell";

function Frame() {
    const [cells, setCells] = useState(Array(9).fill(null));
    const [isXTurn, setIsXTurn] = useState(true);
    const [time, setTime] = useState(5);

    function checkWinner(cells) {
        const combos = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6],
        ];

        for (let combo of combos) {
            const [a, b, c] = combo;
            if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
                return cells[a];
            }
        }

        return false;
    }

    function handleClick(index) {
        const newCells = [...cells];

        // bloque si case remplie ou partie finie
        if (newCells[index] || checkWinner(cells)) return;

        newCells[index] = isXTurn ? "X" : "O";

        setCells(newCells);
        setIsXTurn(!isXTurn);
        setTime(5); // reset timer
    }

    const winner = checkWinner(cells);
    const isDraw = cells.every(cell => cell);

    useEffect(() => {
        if (winner || isDraw) return;

        if (time === 0) {
            setIsXTurn(prev => !prev);
            setTime(5);
            return;
        }

        const timer = setTimeout(() => {
            setTime(time - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [time, winner, isDraw]);

    return (
        <div>
            <h2>
                {winner
                    ? `Winner : ${winner}`
                    : isDraw
                        ? "Draw"
                        : `Tour : ${isXTurn ? "X" : "O"}`}
            </h2>

            <p>Temps restant : {time}s</p>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 60px)",
                    gap: "5px"
                }}
            >
                {cells.map((cell, index) => (
                    <Cell
                        key={index}
                        value={cell}
                        onClick={() => handleClick(index)}
                    />
                ))}
            </div>
        </div>
    );
}

export default Frame;