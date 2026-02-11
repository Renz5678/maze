import { useEffect, useState } from "react";
import Cell from './components/Cell.tsx'
import Matthew from './assets/pictures/matthew.png'
import Cleoh from './assets/pictures/cleoh.png'

type MazeboardProps = {
    setIsComplete: (value: boolean) => void;
}

export default function Mazeboard({ setIsComplete }: MazeboardProps) {
    let mazeBoardLayout: number[][] = [
        [2, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
        [1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1],
        [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
        [1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1],
        [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
        [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1],
        [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ];

    const [player, setPlayer] = useState({ row: 0, col: 0 });

    const movePlayer = (direction: 'up' | 'down' | 'left' | 'right') => {
        let { row, col } = player;

        if (direction === 'up') row--;
        if (direction === 'down') row++;
        if (direction === 'left') col--;
        if (direction === 'right') col++;

        if (
            row < 0 ||
            col < 0 ||
            row >= mazeBoardLayout.length ||
            col >= mazeBoardLayout[0].length
        ) return;

        if (mazeBoardLayout[row][col] === 1) return;

        setPlayer({ row, col });

        if (mazeBoardLayout[row][col] === 3) {
            setIsComplete(true);
        }
    };

    useEffect(() => {
        function handleKeyDown(e: any) {
            if (e.key === "ArrowUp") movePlayer('up');
            if (e.key === "ArrowDown") movePlayer('down');
            if (e.key === "ArrowLeft") movePlayer('left');
            if (e.key === "ArrowRight") movePlayer('right');
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [player]);

    return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-4">
            {/* Maze container */}
            <div className="flex flex-row items-stretch justify-center gap-1 md:gap-4">
                <div className="flex w-[60px] md:w-[100px] lg:w-[150px] items-start">
                    <img src={Matthew} alt="matthew" className="w-full" />
                </div>

                <div className="bg-red-500 aspect-square w-[70vw] md:w-[90vw] max-w-[400px] md:max-w-[500px] lg:max-w-[800px]">
                    {mazeBoardLayout.map((row, r) => (
                        <div key={r} className="flex h-[4%]">
                            {row.map((cell, c) => {
                                const isPlayer = player.row === r && player.col === c;

                                return (
                                    <Cell
                                        key={c}
                                        cell={cell}
                                        isPlayer={isPlayer}
                                    />
                                );
                            })}
                        </div>
                    ))}
                </div>

                <div className="flex w-[60px] md:w-[100px] lg:w-[150px] self-end">
                    <img src={Cleoh} alt="cleoh" className="w-full" />
                </div>
            </div>

            {/* Mobile controls */}
            <div className="md:hidden flex flex-col items-center gap-2 mt-4">
                <button
                    onClick={() => movePlayer('up')}
                    className="w-16 h-16 bg-white rounded-xl text-3xl font-bold shadow-lg active:scale-95 transition-transform"
                >
                    ▲
                </button>
                <div className="flex gap-2">
                    <button
                        onClick={() => movePlayer('left')}
                        className="w-16 h-16 bg-white rounded-xl text-3xl font-bold shadow-lg active:scale-95 transition-transform"
                    >
                        ◀
                    </button>
                    <button
                        onClick={() => movePlayer('down')}
                        className="w-16 h-16 bg-white rounded-xl text-3xl font-bold shadow-lg active:scale-95 transition-transform"
                    >
                        ▼
                    </button>
                    <button
                        onClick={() => movePlayer('right')}
                        className="w-16 h-16 bg-white rounded-xl text-3xl font-bold shadow-lg active:scale-95 transition-transform"
                    >
                        ▶
                    </button>
                </div>
            </div>
        </div>
    );
}