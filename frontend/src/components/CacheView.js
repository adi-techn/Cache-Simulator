export default function CacheView({
     cache,
     capacity,
     hits,
     misses,
     ratio,
     lastAccessedKey,
     lastAction
}) {
     // Fill empty slots up to capacity
     const filledCache = [...cache];

     while (filledCache.length < capacity) {
          filledCache.push(null);
     }

     return (
          <div className="memory-container">

               {/* 🧠 MEMORY BLOCKS */}
               <div className="cache-view">
                    {filledCache.map((item, index) => {
                         return (
                              <div key={index} className="cache-block">
                                   {item ? (
                                        <>
                                             <div>{item.key}:{item.value}</div>

                                             {/* LFU extra */}
                                             {item.freq !== undefined && (
                                                  <div className="meta">f:{item.freq}</div>
                                             )}
                                        </>
                                   ) : (
                                        "EMPTY"
                                   )}
                              </div>
                         );
                    })}
               </div>

               {/* 📊 STATS (BOTTOM PANEL) */}
               <div className="stats-bar">
                    <div>Hits: {hits}</div>
                    <div>Misses: {misses}</div>
                    <div>Ratio: {ratio}</div>
                    <div>Usage: {cache.length}/{capacity}</div>
               </div>

          </div>
     );
}