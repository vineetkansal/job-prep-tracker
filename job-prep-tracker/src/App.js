import React, { useEffect, useState } from 'react';

export default function App() {
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState('');
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('jobTracker');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('jobTracker', JSON.stringify(items));
  }, [items]);

  const addItem = () => {
    if (!company || !topic) return;
    setItems([...items, { company, topic, done: false }]);
    setCompany('');
    setTopic('');
  };

  const toggleDone = (index) => {
    const updated = [...items];
    updated[index].done = !updated[index].done;
    setItems(updated);
  };

  const completed = items.filter((i) => i.done).length;
  const progress = items.length ? Math.round((completed / items.length) * 100) : 0;

  return <div style={{maxWidth:700, margin:'40px auto', padding:20}}>
    <h1>Job Prep Tracker</h1>
    <input placeholder="Company" value={company} onChange={(e)=>setCompany(e.target.value)} />
    <input placeholder="Topic" value={topic} onChange={(e)=>setTopic(e.target.value)} />
    <button onClick={addItem}>Add</button>
    <h3>Progress: {progress}%</h3>
    <ul>{items.map((item, index)=><li key={index}><input type="checkbox" checked={item.done} onChange={()=>toggleDone(index)} /> {item.company} - {item.topic}</li>)}</ul>
  </div>
}
