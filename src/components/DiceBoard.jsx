import { useState } from "react";

function DiceBoard({ playerName, onResult }) {
  const [playerDice, setPlayerDice] = useState(1);
  const [computerDice, setComputerDice] = useState(1);
  const [rolling, setRolling] = useState(false);
  const [message, setMessage] = useState("");

  const rollDice = () => {
    setRolling(true);
    setMessage("Zarlar atılıyor... 🎲");

    const interval = setInterval(() => {
      setPlayerDice(Math.ceil(Math.random() * 6));
      setComputerDice(Math.ceil(Math.random() * 6));
    }, 100);

    setTimeout(() => {
      clearInterval(interval);

      const player = Math.ceil(Math.random() * 6);
      const pc = Math.ceil(Math.random() * 6);

      setPlayerDice(player);
      setComputerDice(pc);
      setRolling(false);

      if (player > pc) {
        setMessage(`${playerName} kazandı! 🎉`);
        onResult("win");
      } else if (player < pc) {
        setMessage("Bilgisayar kazandı 😢");
        onResult("lose");
      } else {
        setMessage("Berabere 🤝");
        onResult("draw");
      }
    }, 3000);
  };

  return (
    <div className="dice-board">
      <div className="dices">
        <div>
          <h2>{playerName}</h2>
          <img src={`/public-images/dice${playerDice}.png`} alt="player dice" />
        </div>
        <div>
          <h2>Bilgisayar</h2>
          <img
            src={`/public-images/dice${computerDice}.png`}
            alt="computer dice"
          />
        </div>
      </div>

      <button onClick={rollDice} disabled={rolling}>
        {rolling ? "Atılıyor..." : "Zar At 🎲"}
      </button>

      <p className="message">{message}</p>
    </div>
  );
}

export default DiceBoard;
