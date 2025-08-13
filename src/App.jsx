import { useState } from "react";
import "./App.css";

function App() {

    const [display,setDisplay] = useState("Greeting Message")

  return (
    <div className="App">
      <div className="greeting-container">{display}</div>
      <div className="buttons">
        <button onClick={()=>setDisplay("สวัสดี!")}>สวัสดี!</button>
        <button onClick={()=>setDisplay("Hi!")}>Hi!</button>
        <button onClick={()=>setDisplay("你好!")}>你好!</button>
      </div>
    </div>
  );
}

export default App;
