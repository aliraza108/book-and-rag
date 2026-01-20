import React, { useState } from 'react';

const PersonalizationControls: React.FC = () => {
  const [softwareExperience, setSoftwareExperience] = useState('');
  const [hardwareExperience, setHardwareExperience] = useState('');

  const handleSave = () => {
    // In a real app, this would send personalization settings to a backend API
    console.log({ softwareExperience, hardwareExperience });
    alert('Personalization settings saved (logged to console). Backend integration pending.');
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '8px', marginTop: '20px' }}>
      <h3>Personalization Settings</h3>
      <div style={{ marginBottom: '10px' }}>
        <label htmlFor="pSoftwareExperience" style={{ display: 'block', marginBottom: '5px' }}>Software Experience:</label>
        <select
          id="pSoftwareExperience"
          value={softwareExperience}
          onChange={(e) => setSoftwareExperience(e.target.value)}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        >
          <option value="">Select...</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label htmlFor="pHardwareExperience" style={{ display: 'block', marginBottom: '5px' }}>Hardware Experience:</label>
        <select
          id="pHardwareExperience"
          value={hardwareExperience}
          onChange={(e) => setHardwareExperience(e.target.value)}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        >
          <option value="">Select...</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>
      <button
        onClick={handleSave}
        style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
      >
        Save Personalization
      </button>
    </div>
  );
};

export default PersonalizationControls;
