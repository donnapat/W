interface DropButtonProps {
  onClick: () => void;
}

const DropButton = ({ onClick }: DropButtonProps) => (
  <button
    className="btn-drop"
    onClick={onClick}
    aria-label="ถอนรายวิชา"
    style={{
      backgroundColor: "#e53935",
      color: "#fff",
      border: "none",
      padding: "6px 12px",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "600",
      marginLeft: "12px",
      transition: "background-color 0.3s ease",
      boxShadow: "0 2px 8px rgba(229, 57, 53, 0.3)",
    }}
    onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#b71c1c")}
    onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#e53935")}
  >
    ถอน
  </button>
);

export default DropButton;
