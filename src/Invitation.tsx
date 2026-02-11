import { useState } from "react";

type InvitationProps = {
    onAccept: () => void;
}

export default function Invitation({ onAccept }: InvitationProps) {
    const [buttonPosition, setButtonPosition] = useState({ top: 0, left: 0 });
    const [isButtonMoved, setIsButtonMoved] = useState(false);

    const handleMouseEnter = () => {
        // Generate random position within the card modal bounds
        // Card is 700px wide and 800px tall with 3rem (48px) padding
        const cardWidth = 700;
        const cardHeight = 800;
        const padding = 48; // 3rem
        const buttonWidth = 250;
        const buttonHeight = 100;

        const maxX = cardWidth - padding * 2 - buttonWidth;
        const maxY = cardHeight - padding * 2 - buttonHeight;

        const randomX = Math.random() * maxX + padding;
        const randomY = Math.random() * maxY + padding;

        setButtonPosition({ top: randomY, left: randomX });
        setIsButtonMoved(true);
    };

    return (
        <div className="relative bg-white w-[90vw] max-w-[700px] h-[80vh] max-h-[800px] rounded-[30px] md:rounded-[50px] flex flex-col items-center justify-center p-8 md:p-12">
            <h1 className="w-full text-center text-4xl md:text-7xl font-maartengFont">I found u na!💓</h1>
            <h1 className="w-full text-center text-2xl md:text-5xl font-maartengFont mt-8 md:mt-16 leading-tight">Jeztra, my baby, will you be my Valentine, forever?</h1>

            <button
                className="w-[80%] h-[80px] md:h-[100px] bg-red-400 mt-6 md:mt-10 rounded-2xl text-xl md:text-2xl font-bold text-white"
                onClick={onAccept}
            >
                Yes
            </button>

            <div className="w-[80%] h-[80px] md:h-[100px] mt-6 md:mt-10">
                <button
                    className="w-full h-full bg-gray-400 rounded-2xl text-2xl font-bold text-black transition-all duration-300"
                    style={isButtonMoved ? {
                        position: 'fixed',
                        top: `${buttonPosition.top}px`,
                        left: `${buttonPosition.left}px`,
                        width: '560px',
                        height: '100px',
                        zIndex: 1000
                    } : {}}
                    onMouseEnter={handleMouseEnter}
                    onTouchStart={handleMouseEnter}
                >
                    Ayaw (di na kita love)
                </button>
            </div>
        </div>
    );
}