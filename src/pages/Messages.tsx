import React, { useState } from 'react';
import { Search, Plus, FileText } from 'lucide-react';
import './Messages.css';

interface Contact {
  id: string;
  name: string;
  initials: string;
  role: string;
  details: string;
  color: string;
}

interface Message {
  id: string;
  text: string;
  sender: 'me' | 'them';
  time: string;
}

const Messages: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chats' | 'renters'>('renters');
  const [selectedContactId, setSelectedContactId] = useState<string | null>('1');
  const [messageInput, setMessageInput] = useState('');

  const contacts: Contact[] = [
    {
      id: '1',
      name: 'Michael Scott',
      initials: 'MS',
      role: 'Lead',
      details: 'Interested in 123 Maple Ave',
      color: '#6dd5ed'
    },
    {
      id: '2',
      name: 'Jane Doe',
      initials: 'JD',
      role: 'Tenant',
      details: '456 Oak St, Apt 4B',
      color: '#ff9966'
    },
    {
      id: '3',
      name: 'Sarah Smith',
      initials: 'SS',
      role: 'Applicant',
      details: 'Applying for 789 Pine Ln',
      color: '#a8e063'
    }
  ];

  const [messages, setMessages] = useState<Record<string, Message[]>>({
    '1': [
      { id: '1', text: 'Hi, is this unit still available?', sender: 'them', time: '10:30 AM' },
      { id: '2', text: 'Yes, it is! Would you like to schedule a viewing?', sender: 'me', time: '10:35 AM' }
    ],
    '2': [
      { id: '1', text: 'I sent the rent payment for this month.', sender: 'them', time: 'Yesterday' }
    ],
    '3': []
  });

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedContactId) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: messageInput,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => ({
      ...prev,
      [selectedContactId]: [...(prev[selectedContactId] || []), newMessage]
    }));

    setMessageInput('');
  };

  const selectedContact = contacts.find(c => c.id === selectedContactId);

  return (
    <div className="messages-container">
      <div className="messages-sidebar">
        <div className="messages-header">
          <h1>Messages</h1>
          <div className="messages-tabs">
            <button 
              className={`tab-btn ${activeTab === 'chats' ? 'active' : ''}`}
              onClick={() => setActiveTab('chats')}
            >
              CHATS
            </button>
            <button 
              className={`tab-btn ${activeTab === 'renters' ? 'active' : ''}`}
              onClick={() => setActiveTab('renters')}
            >
              RENTERS
            </button>
          </div>
        </div>

        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search by Name" className="search-input" />
        </div>

        <div className="contacts-list">
          <div className="contact-group-label">A</div>
          {contacts.map(contact => (
            <div 
              key={contact.id} 
              className={`contact-item ${selectedContactId === contact.id ? 'active' : ''}`}
              onClick={() => setSelectedContactId(contact.id)}
            >
              <div className="avatar" style={{ backgroundColor: contact.color }}>
                {contact.initials}
              </div>
              <div className="contact-info">
                <div className="contact-name">{contact.name}</div>
                <div className="contact-subtext">{contact.role}: {contact.details}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="chat-area">
        {selectedContact ? (
          <>
            <div className="chat-header">
              <div className="avatar" style={{ backgroundColor: selectedContact.color }}>
                {selectedContact.initials}
              </div>
              <div className="contact-info">
                <div className="contact-name">{selectedContact.name}</div>
                <div className="contact-subtext">{selectedContact.role}: {selectedContact.details}</div>
              </div>
              <div style={{ marginLeft: 'auto' }}>
                <FileText size={20} color="#135d90" />
              </div>
            </div>

            <div className="chat-messages">
              {(messages[selectedContact.id] || []).map(msg => (
                <div key={msg.id} className={`message-bubble ${msg.sender === 'me' ? 'sent' : 'received'}`}>
                  {msg.text}
                  <div className="message-time">{msg.time}</div>
                </div>
              ))}
            </div>

            <div className="chat-input-area">
              <button className="icon-btn-circle">
                <Plus size={20} />
              </button>
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="message-input" 
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button className="btn-send" onClick={handleSendMessage}>SEND</button>
            </div>
          </>
        ) : (
          <div className="empty-state">Select a conversation to start messaging</div>
        )}
      </div>
    </div>
  );
};

export default Messages;
