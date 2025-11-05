import { useState } from "react";

function Header({ playerName, setPlayerName }) {
  const [editing, setEditing] = useState(false);
  const [tempName, setTempName] = useState(playerName);

  const handleSave = () => {
    setPlayerName(tempName);
    setEditing(false);
  };

  return (
    <header className="header">
      <h1>🎲 Dice Game</h1>

      <div className="player-name">
        {editing ? (
          <div>
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
            />
            <button onClick={handleSave}>Kaydet</button>
          </div>
        ) : (
          <div>
            <span>{playerName}</span>
            <button onClick={() => setEditing(true)}>Düzenle</button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
