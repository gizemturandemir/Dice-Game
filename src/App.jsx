import { useState } from "react";
import DiceBoard from "./components/DiceBoard";
import "./App.css";

function App() {
  const [playerName, setPlayerName] = useState("Oyuncu 1");
  const [score, setScore] = useState({ win: 0, lose: 0, draw: 0 });
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState("");

  const handleResult = (result) => {
    setScore((prev) => ({
      ...prev,
      [result]: prev[result] + 1,
    }));
  };

  const handleNameSave = () => {
    if (newName.trim() !== "") {
      setPlayerName(newName);
    }
    setEditing(false);
  };

  return (
    <div className="app">
      <h1>🎲 Dice Game 🎲</h1>

      {/* Oyuncu ismini gösterme veya düzenleme alanı */}
      {editing ? (
        <div className="name-edit">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Yeni isim girin"
          />
          <button onClick={handleNameSave}>Kaydet</button>
        </div>
      ) : (
        <div>
          <h2>{playerName}</h2>
          <button onClick={() => setEditing(true)}>İsmi Düzenle ✏️</button>
        </div>
      )}

      {/* Zar tahtası */}
      <DiceBoard playerName={playerName} onResult={handleResult} />

      {/* Skor tablosu */}
      <div className="scoreboard">
        <h3>Skor Tablosu</h3>
        <p>🏆 Kazanma: {score.win}</p>
        <p>💀 Kaybetme: {score.lose}</p>
        <p>🤝 Berabere: {score.draw}</p>
      </div>
    </div>
  );
}

export default App;
