function EmergencyCard({ emoji, title, onSelect }) {
  return (
    <button
      onClick={onSelect}
      style={{
        margin: "10px",
        padding: "15px 25px",
        fontSize: "18px",
        borderRadius: "10px",
        cursor: "pointer",
      }}
    >
      {emoji} {title}
    </button>
  );
}

export default EmergencyCard;