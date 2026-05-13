import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import { ArrowLeft, BookOpen, CheckCircle, Plus, Info, ShieldCheck } from 'lucide-react';

const CompanyDetail = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const { tasks, addTask, toggleStatus } = useTasks();

  const companyTasks = tasks.filter(t => t.company.toLowerCase() === name.toLowerCase());

  // Curated data based on company
  const companyData = {
    'TCS': {
      topics: ['Quantitative Aptitude (NQT)', 'Coding: Arrays & Strings', 'English Communication', 'Technical Interview Prep'],
      description: 'Tata Consultancy Services focus on NQT performance and basic coding proficiency.',
      color: '#1b365d'
    },
    'Infosys': {
      topics: ['InfyTQ Python/Java', 'DBMS & SQL Queries', 'Puzzles & Analytical Reasoning', 'System Design Basics'],
      description: 'Infosys values deep understanding of programming languages and logical thinking.',
      color: '#007cc3'
    },
    'Wipro': {
      topics: ['Elite NTH Aptitude', 'WriteX Essay Writing', 'Technical MCQs (OS, Networking)', 'HR Behavioral Questions'],
      description: 'Wipro focuses on overall personality, communication, and technical fundamentals.',
      color: '#702082'
    },
    'Google': {
      topics: ['Advanced DSA (Graphs, DP)', 'Scalable System Design', 'Googleyness (Leadership)', 'Unit Testing & Code Quality'],
      description: 'Google looks for exceptional problem-solving skills and engineering excellence.',
      color: '#db4437'
    }
  };

  const currentData = companyData[name] || { topics: ['Basic Aptitude', 'Technical MCQs', 'HR Preparation'], description: 'Standard recruitment pattern preparation.', color: 'var(--primary)' };

  const handleAddSuggested = (topic) => {
    addTask({ company: name, topic: topic, priority: 'High', note: 'Suggested by PrepTracker' });
  };

  return (
    <div>
      <button 
        onClick={() => navigate('/companies')} 
        style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', marginBottom: 24, fontWeight: 600 }}
      >
        <ArrowLeft size={18} /> Back to Companies
      </button>

      <header className="card" style={{ marginBottom: 32, borderLeft: `8px solid ${currentData.color}` }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>{name} Preparation Plan</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: 700 }}>{currentData.description}</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 32 }}>
        {/* Curated Roadmap */}
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <BookOpen size={22} color="var(--primary)" />
            Curated Learning Roadmap
          </h3>
          <div className="card" style={{ padding: 0 }}>
            {currentData.topics.map((topic, i) => {
              const isAdded = companyTasks.some(t => t.topic === topic);
              return (
                <div key={i} style={{ 
                  padding: '20px 24px', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  borderBottom: i === currentData.topics.length - 1 ? 'none' : '1px solid var(--border)'
                }}>
                  <span style={{ fontWeight: 500 }}>{topic}</span>
                  {isAdded ? (
                    <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600 }}>
                      <CheckCircle size={16} /> Added
                    </span>
                  ) : (
                    <button 
                      onClick={() => handleAddSuggested(topic)}
                      className="btn" 
                      style={{ padding: '6px 12px', fontSize: 12, background: '#f1f5f9', color: 'var(--primary)' }}
                    >
                      <Plus size={14} /> Add to My Plan
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Your Progress */}
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <ShieldCheck size={22} color="var(--success)" />
            Your Personal Roadmap
          </h3>
          <div className="card">
            {companyTasks.length > 0 ? (
              <ul style={{ listStyle: 'none' }}>
                {companyTasks.map(task => (
                  <li key={task.id} style={{ 
                    padding: '12px 0', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 12,
                    borderBottom: '1px solid #f1f5f9'
                  }}>
                    <input 
                      type="checkbox" 
                      checked={task.status === 'completed'} 
                      onChange={() => toggleStatus(task.id)}
                      style={{ width: 18, height: 18, cursor: 'pointer' }}
                    />
                    <span style={{ 
                      flex: 1, 
                      textDecoration: task.status === 'completed' ? 'line-through' : 'none',
                      color: task.status === 'completed' ? 'var(--text-muted)' : 'inherit'
                    }}>
                      {task.topic}
                    </span>
                    <span className={`badge badge-${task.priority === 'High' ? 'danger' : 'warning'}`} style={{ fontSize: 10 }}>
                      {task.priority}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <Info size={32} color="var(--text-muted)" style={{ marginBottom: 12 }} />
                <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>No personal tasks for {name} yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetail;
