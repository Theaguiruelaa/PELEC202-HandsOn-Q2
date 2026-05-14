import React, { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* 🟣 TITLE (fixed layout) */}
        <h1 style={styles.titleMain}>INTERACTIVE COUNTER</h1>
        <h2 style={styles.titleSub}>MESSAGE APP</h2>

        {/* Counter */}
        <h2 style={styles.count}>Count: {count}</h2>

        {/* Goal message */}
        {count >= 5 && (
          <h3 style={styles.goal}>Goal Reached!</h3>
        )}

        {/* Increase + Decrease */}
        <div style={styles.row}>
          <button style={styles.blueBtn} onClick={increase}>
            Increase
          </button>

          <button style={styles.pinkBtn} onClick={decrease}>
            Decrease
          </button>
        </div>

        {/* Reset */}
        <div style={styles.centerRow}>
          <button style={styles.resetBtn} onClick={reset}>
            Reset
          </button>
        </div>

        <hr style={styles.line} />

        {/* Input */}
        <h3 style={styles.subtitle}>Custom Message</h3>

        <input
          style={styles.input}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something..."
        />

        <p style={styles.text}>You typed: {text}</p>
      </div>
    </div>
  );
}

/* 🎨 STYLES */
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #4facfe, #ff6ec7)",
    fontFamily: "Arial",
  },

  card: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "15px",
    width: "380px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
  },

  /* 🟣 TITLE FIX */
  titleMain: {
    fontSize: "26px",
    fontWeight: "bold",
    color: "#4facfe",
    marginBottom: "5px",
    letterSpacing: "1px",
  },

  titleSub: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#ff6ec7",
    marginTop: "0",
    marginBottom: "15px",
  },

  count: {
    fontSize: "28px",
    color: "#ff6ec7",
  },

  goal: {
    color: "#00c853",
    margin: "10px 0",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
    gap: "10px",
  },

  centerRow: {
    display: "flex",
    justifyContent: "center",
    marginTop: "10px",
  },

  blueBtn: {
    backgroundColor: "#4facfe",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    flex: 1,
  },

  pinkBtn: {
    backgroundColor: "#ff6ec7",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    flex: 1,
  },

  resetBtn: {
    backgroundColor: "#333",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "50%",
  },

  line: {
    margin: "20px 0",
  },

  subtitle: {
    color: "#333",
  },

  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "2px solid #4facfe",
    outline: "none",
  },

  text: {
    marginTop: "10px",
    color: "#ff6ec7",
    fontWeight: "bold",
  },
};