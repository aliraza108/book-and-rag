import React from 'react';

interface TranslationControlsProps {
  onToggleLanguage: (lang: string) => void;
  currentLanguage: string;
}

const TranslationControls: React.FC<TranslationControlsProps> = ({ onToggleLanguage, currentLanguage }) => {
  return (
    <div style={{ padding: '10px', border: '1px solid #eee', borderRadius: '8px', marginTop: '20px' }}>
      <h3>Language Selection</h3>
      <button
        onClick={() => onToggleLanguage('en')}
        style={{
          padding: '8px 12px',
          marginRight: '10px',
          backgroundColor: currentLanguage === 'en' ? '#007bff' : '#f0f0f0',
          color: currentLanguage === 'en' ? 'white' : 'black',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        English
      </button>
      <button
        onClick={() => onToggleLanguage('ur')}
        style={{
          padding: '8px 12px',
          backgroundColor: currentLanguage === 'ur' ? '#007bff' : '#f0f0f0',
          color: currentLanguage === 'ur' ? 'white' : 'black',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        اردو (Urdu)
      </button>
    </div>
  );
};

export default TranslationControls;
