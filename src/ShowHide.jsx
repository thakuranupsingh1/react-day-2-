// ShowHide.jsx
import { useState } from "react";

function ShowHide() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <h3>Show / Hide Content</h3>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>

      {show && <p>This content can be hidden.</p>}
    </div>
  );
}

export default ShowHide;