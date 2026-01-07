import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Activity } from 'lucide-react';

const LRUVisualizer = () => {
  const [capacity, setCapacity] = useState(4);
  const [cache, setCache] = useState([]); // Array represents the Linked List (Index 0 = Head)
  const [keyInput, setKeyInput] = useState('');
  const [valInput, setValInput] = useState('');
  const [logs, setLogs] = useState(["Initialize cache with capacity " + capacity]);

  const addLog = (msg) => setLogs(prev => [msg, ...prev].slice(0, 5));

  const handleGet = () => {
    if (!keyInput) return;
    const index = cache.findIndex(item => item.key === keyInput);

    if (index !== -1) {
      addLog(`Hit! Moving ${keyInput} to Most Recently Used.`);
      const newCache = [...cache];
      const [target] = newCache.splice(index, 1);
      setCache([target, ...newCache]);
    } else {
      addLog(`Miss! Key ${keyInput} not found.`);
    }
    setKeyInput('');
  };

  const handlePut = () => {
    if (!keyInput || !valInput) return;
    const index = cache.findIndex(item => item.key === keyInput);

    if (index !== -1) {
      // Update existing
      addLog(`Updating ${keyInput}. Moving to front.`);
      const newCache = [...cache];
      newCache.splice(index, 1);
      setCache([{ key: keyInput, value: valInput }, ...newCache]);
    } else {
      // Add new
      if (cache.length >= capacity) {
        addLog(`Full! Evicting Least Recently Used: ${cache[cache.length - 1].key}`);
        const newCache = cache.slice(0, -1);
        setCache([{ key: keyInput, value: valInput }, ...newCache]);
      } else {
        addLog(`Adding ${keyInput} to cache.`);
        setCache([{ key: keyInput, value: valInput }, ...cache]);
      }
    }
    setKeyInput('');
    setValInput('');
  };

  return (
    <div className="p-8 bg-slate-900 min-h-screen text-white font-sans">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Activity className="text-blue-400" /> LRU Cache Visualizer
      </h1>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h2 className="text-sm uppercase tracking-widest text-slate-400 mb-4">Operations</h2>
          <div className="flex gap-2 mb-4">
            <input 
              placeholder="Key" 
              className="bg-slate-700 p-2 rounded w-full"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
            />
            <input 
              placeholder="Value" 
              className="bg-slate-700 p-2 rounded w-full"
              value={valInput}
              onChange={(e) => setValInput(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button onClick={handlePut} className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded font-bold w-full transition">PUT</button>
            <button onClick={handleGet} className="bg-emerald-600 hover:bg-emerald-500 px-4 py-2 rounded font-bold w-full transition">GET</button>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h2 className="text-sm uppercase tracking-widest text-slate-400 mb-4">Logs</h2>
          <div className="text-sm font-mono space-y-1">
            {logs.map((log, i) => (
              <div key={i} className={i === 0 ? "text-blue-400" : "text-slate-500"}>
                {`> ${log}`}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Visualization Area */}
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
           <span className="text-slate-400">Most Recently Used (Head)</span>
           <span className="text-slate-400 text-right">Least Recently Used (Tail)</span>
        </div>
        
        <div className="flex gap-4 items-center justify-center min-h-[150px] border-2 border-dashed border-slate-700 rounded-2xl p-8">
          <AnimatePresence mode='popLayout'>
            {cache.map((node, index) => (
              <React.Fragment key={node.key}>
                <motion.div
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0, y: 20 }}
                  className="relative group w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex flex-col items-center justify-center shadow-xl border border-blue-400"
                >
                  <div className="text-xs absolute top-1 left-2 opacity-50 font-mono">#{index}</div>
                  <div className="text-xl font-bold">{node.key}</div>
                  <div className="text-xs text-blue-100 italic">{node.value}</div>
                </motion.div>
                {index !== cache.length - 1 && (
                  <motion.div layout>
                    <ArrowRight className="text-slate-600" />
                  </motion.div>
                )}
              </React.Fragment>
            ))}
            {cache.length === 0 && <p className="text-slate-500 italic">Cache is currently empty</p>}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-8 text-center text-slate-500 text-sm">
        Capacity: {capacity} | Items in Cache: {cache.length}
      </div>
    </div>
  );
};

export default LRUVisualizer;