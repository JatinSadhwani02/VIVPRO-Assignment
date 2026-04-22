import React, { useState } from "react";

function Search({ onSearch }) {
  const [input, setInput] = useState("");

  return (
    <div style={{ marginBottom: "15px" }}>
      <input
        placeholder="Search by title..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={() => onSearch(input)} className="pointerCursor">
        Get Song
      </button>
    </div>
  );
}

export default Search;