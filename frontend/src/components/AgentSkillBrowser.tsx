import React from 'react';

interface AgentSkillBrowserProps {
  // In a real app, this might take a list of available skills from a backend API
}

const AgentSkillBrowser: React.FC<AgentSkillBrowserProps> = () => {
  const availableSkills = [
    { name: 'Content Summarizer', description: 'Summarizes text content.', endpoint: '/api/agents/summarize' },
    { name: 'Question Answering', description: 'Answers questions based on provided context.', endpoint: '/api/agents/qa' },
    { name: 'Personalized Learning Path Generator', description: 'Suggests learning paths based on user profiles.', endpoint: '/api/agents/personalize-path' },
    { name: 'Urdu Translator', description: 'Translates English text to Urdu.', endpoint: '/api/agents/translate' },
  ];

  return (
    <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Reusable AI Agent Skills</h2>
      <p>Explore the AI agent skills available for integration and reuse.</p>

      {availableSkills.map((skill, index) => (
        <div key={index} style={{ marginBottom: '15px', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
          <h3>{skill.name}</h3>
          <p>{skill.description}</p>
          <p><strong>Endpoint:</strong> <code>{skill.endpoint}</code> (requires backend implementation)</p>
          {/* Add more details or a "Try it out" button in a real application */}
        </div>
      ))}

      <p>Refer to the <a href="/docs/agent_integration">Agent Skill Integration Guide</a> for more details.</p>
    </div>
  );
};

export default AgentSkillBrowser;
