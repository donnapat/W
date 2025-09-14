// src/component/CounterDec.tsx

import { useCounterStore } from "../store/counterStore"; // ✅ แก้ชื่อไฟล์ให้ถูก

const CounterDec = () => {
  const { count, decrease, reset } = useCounterStore();

  return (
    <div className="counter-container">
      <h2>🧮 Counter</h2>
      <p style={{ fontSize: "24px", fontWeight: "bold" }}>{count}</p>
      <div className="button-group">
        <button onClick={decrease} className="btn btn-decrease">
          ➖ Decrease
        </button>
        <button onClick={reset} className="btn btn-reset">
          🔁 Reset
        </button>
      </div>
    </div>
  );
};

export default CounterDec;
