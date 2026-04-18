export default function Message({ type, text }) {
  return (
    <div className={type}>
      <strong>{type === "user" ? "" : ""}</strong>
      {text}
    </div>
  );
}