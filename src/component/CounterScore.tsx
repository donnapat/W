// CounterScore.tsx

import { useCounterStore } from "../store/counterStore";

const CounterScore = () => {
  const { count } = useCounterStore();

  return (
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      <h1 style={{ color: "#2e7d32" }}>🎯 คะแนนรวม: {count * 10}</h1>
    </div>
  );
};

export default CounterScore;
