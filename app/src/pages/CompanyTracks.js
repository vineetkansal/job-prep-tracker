import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import { ExternalLink, BookOpen, MessageSquare, Code } from 'lucide-react';

const CompanyCard = ({ name, description, color, tasksCount }) => {
  const navigate = useNavigate();
  return (
    <div className="card" style={{ borderTop: `4px solid ${color}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h3 style={{ fontSize: 20, fontWeight: 700 }}>{name}</h3>
        <span className="badge" style={{ background: color + '20', color: color }}>{tasksCount} Tasks</span>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 20 }}>{description}</p>
      
      <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <div style={{ flex: 1, textAlign: 'center', padding: 8, background: '#f8fafc', borderRadius: 8 }}>
          <Code size={18} style={{ color: 'var(--primary)', marginBottom: 4 }} />
          <p style={{ fontSize: 10, fontWeight: 600 }}>CODING</p>
        </div>
        <div style={{ flex: 1, textAlign: 'center', padding: 8, background: '#f8fafc', borderRadius: 8 }}>
          <BookOpen size={18} style={{ color: '#ec4899', marginBottom: 4 }} />
          <p style={{ fontSize: 10, fontWeight: 600 }}>APTITUDE</p>
        </div>
        <div style={{ flex: 1, textAlign: 'center', padding: 8, background: '#f8fafc', borderRadius: 8 }}>
          <MessageSquare size={18} style={{ color: '#10b981', marginBottom: 4 }} />
          <p style={{ fontSize: 10, fontWeight: 600 }}>HR PREP</p>
        </div>
      </div>

      <button 
        onClick={() => navigate(`/companies/${name}`)}
        className="btn" 
        style={{ width: '100%', background: '#f1f5f9', color: 'var(--text-main)', fontSize: 13 }}
      >
        View Preparation Plan
        <ExternalLink size={14} />
      </button>
    </div>
  );
};

const CompanyTracks = () => {
  const { tasks } = useTasks();

  const companies = [
    { name: 'TCS', description: 'Focus on NQT, coding and advanced aptitude sections.', color: '#1b365d' },
    { name: 'Infosys', description: 'Prepare for InfyTQ, HackWithInfy and system rounds.', color: '#007cc3' },
    { name: 'Wipro', description: 'Focus on Elite NTH and Turbo hiring patterns.', color: '#702082' },
    { name: 'Accenture', description: 'Prepare for cognitive and technical assessments.', color: '#a100ff' },
    { name: 'Cognizant', description: 'Focus on GenC, GenC Next and technical interviews.', color: '#0033a0' },
    { name: 'Google/Amazon', description: 'Advanced DSA, System Design and behavioral prep.', color: '#db4437' },
  ];

  return (
    <div>
      <header style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>Company-Wise Preparation</h1>
        <p style={{ color: 'var(--text-muted)' }}>Tailored tracks for top recruitment patterns.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {companies.map(company => (
          <CompanyCard 
            key={company.name} 
            {...company} 
            tasksCount={tasks.filter(t => t.company.toLowerCase().includes(company.name.toLowerCase())).length}
          />
        ))}
      </div>
    </div>
  );
};

export default CompanyTracks;
