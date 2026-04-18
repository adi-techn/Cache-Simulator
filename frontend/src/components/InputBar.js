export default function InputBar({ input, setInput, send }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && input.trim()) {
      send();   // trigger send
    }
  };

  return (
    <div className="input-box">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}  
        placeholder="Type command..."
      />
      <button onClick={send}>Send</button>
    </div>
  );
}