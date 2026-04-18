import { useState } from "react";
import ChatBox from "./components/ChatBox";
import InputBar from "./components/InputBar";
import * as api from "./services/api";
import "./App.css";
import StatsGraph from "./components/StatsGraph";
import CacheView from "./components/CacheView";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [ratioHistory, setRatioHistory] = useState([]);
  const [cacheData, setCacheData] = useState([]);
  const [started, setStarted] = useState(false);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [cacheType, setCacheType] = useState("LRU");
  const [capacity, setCapacity] = useState("");
  const [lastAccessedKey, setLastAccessedKey] = useState(null);
  const [lastAction, setLastAction] = useState(""); // "hit" or "miss"

  const ratio = hits + misses === 0 
  ? 0 
  : (hits / (hits + misses)).toFixed(2);

  // Initialize cache
  const startCache = async () => {
    if (!capacity) return alert("Enter capacity!");

    try {
      const res = await api.init(cacheType, capacity).then(r => r.text());

      setStarted(true);

      setMessages([
        { type: "bot", text: res }
      ]);
    } catch {
      alert("Backend error!");
    }
  };

  // Chat commands (same as original)
  const send = async () => {
    if (!input.trim()) return;

    let parts = input.split(" ");
    let cmd = parts[0].toUpperCase();
    let response = "";

    try {
      if (cmd === "PUT") {
        response = await api.put(parts[1], parts[2]).then(r => r.text());

        // update cache locally
        let newCache = [...cacheData];

        // check if key exists
        let index = newCache.findIndex(x => x.key === parts[1]);

        if (index !== -1) {
          newCache[index].value = parts[2];
        } else {
          if (newCache.length >= capacity) {
            newCache.shift(); // simulate eviction (LRU)
          }
          newCache.push({ key: parts[1], value: parts[2] });
        }

        setCacheData(newCache);
      }
      else if (cmd === "GET") {
        const key = parts[1];
        let res = await api.get(key).then(r => r.text());
        response = res;

        setLastAccessedKey(key);

        if (res === "-1") {
          setMisses(prev => prev + 1);
          setLastAction("miss");
        } else {
          setHits(prev => prev + 1);
          setLastAction("hit");
        }
        const newRatio = hits + misses + 1 === 0 ? 0
        : (hits + (res !== "-1" ? 1 : 0))/(hits + misses + 1);

        setRatioHistory(prev => [...prev, newRatio]);
      }
      else if (cmd === "DISPLAY") {
        response = "Use live view on right 👉";
        // let res = await api.display().then(r => r.text());
        // response = res;

        // const parsed = res
        //   .replace(/[{}]/g, "")
        //   .split(",")
        //   .filter(x => x)
        //   .map(pair => {
        //     let [k, v] = pair.split("=");
        //     return { key: k.trim(), value: v.trim() };
        //   });

        // setCacheData(parsed);
      }else {
        response = "Invalid command!";
      }
    } catch {
      response = "Backend not running!";
    }

    setMessages([
      ...messages,
      { type: "user", text: input },
      { type: "bot", text: response }
    ]);

    setInput("");
  };

  return (
    <div className="main-container">

      {/* LEFT SIDE */}
      <div className="left-panel">
        <h2>⚡ Cache Simulator</h2>

        <div className="setup-box">
          <select
            value={cacheType}
            onChange={(e) => setCacheType(e.target.value)}
          >
            <option value="LRU">LRU</option>
            <option value="LFU">LFU</option>
          </select>

          <input
            type="number"
            placeholder="Capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
          />

          <button onClick={startCache}>Start</button>
        </div>

        <ChatBox messages={messages} />
        <InputBar input={input} setInput={setInput} send={send} />
      </div>

      {/* RIGHT SIDE */}
      <div className="right-panel">
        <h3>Memory View</h3>
        <CacheView 
          cache={cacheData} 
          capacity={capacity} 
          hits={hits} 
          misses={misses} 
          ratio={ratio}
          lastAccessedKey={lastAccessedKey}
          lastAction={lastAction}
        />
        <StatsGraph history={ratioHistory} />
      </div>

    </div>
  );
}

export default App;