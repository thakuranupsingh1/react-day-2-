// TextUpdater.jsx
import { useState } from "react";

function TextUpdater() {
  const [text, setText] = useState("");

  return (
    <div>
      <h3>Text Updater</h3>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something"
      />
      <p>You typed: {text}</p>
    </div>
  );
}

export default TextUpdater;