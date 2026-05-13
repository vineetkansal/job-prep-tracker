import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Trophy, Star, Target, Zap, Award, CheckCircle2 } from 'lucide-react';

const AchievementCard = ({ title, description, icon: Icon, isUnlocked, color }) => (
  <div className="card" style={{ 
    opacity: isUnlocked ? 1 : 0.6, 
    borderLeft: `6px solid ${isUnlocked ? color : '#e2e8f0'}`,
    position: 'relative',
    overflow: 'hidden'
  }}>
    {!isUnlocked && (
      <div style={{ 
        position: 'absolute', top: 12, right: 12, 
        background: '#f1f5f9', padding: '4px 8px', borderRadius: 4,
        fontSize: 10, fontWeight: 700, color: '#94a3b8'
      }}>LOCKED</div>
    )}
    <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
      <div style={{ 
        background: isUnlocked ? color + '15' : '#f1f5f9', 
        color: isUnlocked ? color : '#94a3b8', 
        padding: 16, borderRadius: 12 
      }}>
        <Icon size={32} />
      </div>
      <div>
        <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{title}</h3>
        <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>{description}</p>
      </div>
    </div>
  </div>
);

const Achievements = () => {
  const { tasks } = useTasks();
  
  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const distinctCompanies = new Set(tasks.map(t => t.company)).size;
  const highPriorityCompleted = tasks.filter(t => t.status === 'completed' && t.priority === 'High').length;

  const achievementsList = [
    {
      title: "Quick Starter",
      description: "Complete your first preparation task.",
      icon: Zap,
      isUnlocked: completedCount >= 1,
      color: "#f59e0b"
    },
    {
      title: "Consistent Learner",
      description: "Complete at least 5 tasks.",
      icon: Target,
      isUnlocked: completedCount >= 5,
      color: "#3b82f6"
    },
    {
      title: "Company Scout",
      description: "Add tasks for 3 different companies.",
      icon: Star,
      isUnlocked: distinctCompanies >= 3,
      color: "#8b5cf6"
    },
    {
      title: "Priority Ace",
      description: "Complete 3 High priority tasks.",
      icon: Trophy,
      isUnlocked: highPriorityCompleted >= 3,
      color: "#ef4444"
    },
    {
      title: "Placement Ready",
      description: "Complete 10 tasks in total.",
      icon: Award,
      isUnlocked: completedCount >= 10,
      color: "#10b981"
    },
    {
      title: "The Specialist",
      description: "Complete 5 tasks for a single company.",
      icon: CheckCircle2,
      isUnlocked: Object.values(tasks.reduce((acc, t) => {
        if (t.status === 'completed') acc[t.company] = (acc[t.company] || 0) + 1;
        return acc;
      }, {})).some(count => count >= 5),
      color: "#ec4899"
    }
  ];

  return (
    <div>
      <header style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>Your Achievements</h1>
        <p style={{ color: 'var(--text-muted)' }}>Celebrate your milestones and keep the momentum going!</p>
      </header>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', 
        gap: 24 
      }}>
        {achievementsList.map((ach, index) => (
          <AchievementCard key={index} {...ach} />
        ))}
      </div>

      <div className="card" style={{ marginTop: 40, background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', color: 'white', border: 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Preparation Streak</h2>
            <p style={{ opacity: 0.9 }}>You have unlocked {achievementsList.filter(a => a.isUnlocked).length} of {achievementsList.length} trophies!</p>
          </div>
          <div style={{ fontSize: 48, fontWeight: 800 }}>
            {Math.round((achievementsList.filter(a => a.isUnlocked).length / achievementsList.length) * 100)}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;
