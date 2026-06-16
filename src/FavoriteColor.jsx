// FavoriteColor.jsx
import { useState } from "react";

function FavoriteColor() {
  const [color, setColor] = useState("Blue");

  return (
    <div>
      <h3>Favorite Color</h3>
      <p>Selected Color: {color}</p>

      <button onClick={() => setColor("Red")}>Red</button>
      <button onClick={() => setColor("Green")}>Green</button>
      <button onClick={() => setColor("Blue")}>Blue</button>
    </div>
  );
}

export default FavoriteColor;