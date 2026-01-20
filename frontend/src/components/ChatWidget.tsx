import React, { useState, useEffect } from 'react';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSendMessage = async () => {
    if (input.trim()) {
      const userMessage = `You: ${input}`;
      setMessages((prev) => [...prev, userMessage]);
      setInput('');
      setLoading(true);

      try {
        const response = await fetch('http://localhost:5001/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ question: input }),
        });

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        const botMessage = `Chatbot: ${data.response}`;
        setMessages((prev) => [...prev, botMessage]);
      } catch (error) {
        console.error('There was a problem with the fetch operation:', error);
        setMessages((prev) => [...prev, 'Chatbot: Sorry, something went wrong.']);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      width: isOpen ? '300px' : '60px',
      height: isOpen ? '400px' : '60px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      backgroundColor: 'white',
      zIndex: 1000,
      transition: 'all 0.3s ease-in-out',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <button
        onClick={toggleChat}
        style={{
          width: '100%',
          height: '60px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: isOpen ? '8px 8px 0 0' : '8px',
          cursor: 'pointer',
          fontSize: '18px',
          fontWeight: 'bold',
        }}
      >
        {isOpen ? 'Close Chat' : 'Chat'}
      </button>

      {isOpen && (
        <div style={{
          flexGrow: 1,
          padding: '10px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '5px',
        }}>
          {messages.map((msg, index) => (
            <div key={index} style={{
              backgroundColor: msg.startsWith('You:') ? '#e6f7ff' : '#f0f0f0',
              padding: '8px',
              borderRadius: '5px',
              alignSelf: msg.startsWith('You:') ? 'flex-end' : 'flex-start',
              maxWidth: '80%',
            }}>
              {msg}
            </div>
          ))}
          {loading && <div>Chatbot: Thinking...</div>}
        </div>
      )}

      {isOpen && (
        <div style={{
          display: 'flex',
          padding: '10px',
          borderTop: '1px solid #eee',
        }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            style={{
              flexGrow: 1,
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '5px',
              marginRight: '5px',
            }}
          />
          <button
            onClick={handleSendMessage}
            style={{
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              padding: '8px 12px',
              cursor: 'pointer',
            }}
          >
            Send
          </button>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
