import { useState, useEffect } from "react";
import Mazeboard from "./MazeBoard";
import Invitation from "./Invitation";
import Accept from "./Accept";

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [showInvitation, setShowInvitation] = useState(false);
  const [showAccept, setShowAccept] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, left: 0 });
  const [isButtonMoved, setIsButtonMoved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setShowCard(true);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isComplete) {
      setIsPlaying(false);
      setShowInvitation(true);
      setShowCard(false);
    }
  }, [isComplete]);

  const handleMouseEnter = () => {
    // Generate random position within the card modal bounds
    // Card is 650px wide and 800px tall with 4rem (64px) padding
    const cardWidth = 650;
    const cardHeight = 800;
    const padding = 64; // 4rem
    const buttonWidth = 250;
    const buttonHeight = 100;

    const maxX = cardWidth - padding * 2 - buttonWidth;
    const maxY = cardHeight - padding * 2 - buttonHeight;

    const randomX = Math.random() * maxX + padding;
    const randomY = Math.random() * maxY + padding;

    setButtonPosition({ top: randomY, left: randomX });
    setIsButtonMoved(true);
  };

  const handleAccept = () => {
    setShowInvitation(false);
    setShowAccept(true);
  };

  return (
    <div className="bg-red-400 h-screen w-screen flex justify-center items-center">
      {showAccept ? (
        <Accept />
      ) : showInvitation ? (
        <Invitation onAccept={handleAccept} />
      ) : (
        <>
          {!showCard && <div
            className="relative cursor-pointer transition-all duration-700 ease-in-out w-[90vw] max-w-[650px]"
            onClick={() => setIsOpen(!isOpen)}
            style={{
              opacity: isOpen ? 0 : 1,
              transform: isOpen ? 'scale(0.95)' : 'scale(1)'
            }}
          >
            {/* Main envelope body */}
            <div
              className="relative bg-gray-200 border-2 border-gray-300 w-full aspect-[1.625]"
            >
              {/* Left bottom triangle */}
              <div
                className="absolute bottom-0 left-0"
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '325px solid #f5f5f5',
                  borderBottom: '200px solid transparent',
                  zIndex: 1
                }}
              />

              {/* Right bottom triangle */}
              <div
                className="absolute bottom-0 right-0"
                style={{
                  width: 0,
                  height: 0,
                  borderRight: '325px solid #f5f5f5',
                  borderBottom: '200px solid transparent',
                  zIndex: 1
                }}
              />
            </div>

            {/* Envelope flap */}
            <div
              className={`absolute top-0 left-0 transition-all duration-500 ease-in-out`}
              style={{
                width: 0,
                height: 0,
                borderLeft: '325px solid transparent',
                borderRight: '325px solid transparent',
                borderTop: '200px solid #d4d4d4',
                zIndex: 2,
                transformOrigin: 'top center',
                transform: isOpen ? 'rotateX(180deg)' : 'rotateX(0deg)'
              }}
            >
              {/* Inner flap shadow */}
              <div
                style={{
                  position: 'absolute',
                  top: '-200px',
                  left: '-325px',
                  width: 0,
                  height: 0,
                  borderLeft: '325px solid transparent',
                  borderRight: '325px solid transparent',
                  borderTop: '200px solid #c0c0c0'
                }}
              />
            </div>
          </div>}
          {!isPlaying && showCard &&
            <div
              className="relative bg-white w-[90vw] max-w-[650px] h-[80vh] max-h-[800px] rounded-[50px] flex flex-col items-center justify-center p-8 md:p-16 transition-all duration-700 ease-out"
              style={{
                animation: 'fadeInScale 0.7s ease-out forwards'
              }}
            >
              <h1 className="text-5xl md:text-8xl font-maartengFont text-center">Hello, baby!</h1>

              <h1 className="text-2xl md:text-4xl mt-6 md:mt-10 font-maartengFont text-center">play po ikaw plithh😚🥰</h1>

              <button className="w-[80%] h-[100px] bg-red-400 mt-10 rounded-2xl text-2xl font-bold text-white"
                onClick={() => setIsPlaying(true)}>Play</button>

              <div className="w-[80%] h-[100px] mt-10">
                <button
                  className="w-full h-full bg-gray-400 rounded-2xl text-2xl font-bold text-black transition-all duration-300"
                  style={isButtonMoved ? {
                    position: 'fixed',
                    top: `${buttonPosition.top}px`,
                    left: `${buttonPosition.left}px`,
                    width: '520px',
                    height: '100px',
                    zIndex: 1000
                  } : {}}
                  onMouseEnter={handleMouseEnter}
                  onTouchStart={handleMouseEnter}
                  onClick={() =>
                    alert("No baby bawal no choice ikaw. di mo na ba talaga ko love?")
                  }
                >Ayaw (di na kita love)</button>
              </div>
            </div>}

          {isPlaying && <Mazeboard setIsComplete={setIsComplete} />}
        </>
      )}
    </div>
  );
}

export default App