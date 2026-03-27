import { useState, useRef, useEffect } from 'react';
import Sidebar from '../components/Layout/Sidebar';
import Navbar from '../components/Navbar';
import './Messages.css';

// Mock data for conversations (replace with API calls later)
const mockConversations = [
  {
    id: 1,
    name: 'Dr. Sarah Jenkins',
    role: 'Cardiology Specialist',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBm73eeEatZCdGmz9AVleJq6gG6j_Xw0_qcjfIJFAM1iMvFvg6ZXFsHat-49CxExrLKN0kTZo4SOEO0F5Fc5LArW8W6v-cIpbqbuE3k-cazsYXOSavqeuH3yHZEBYcmw9xb683AtRlzwD9Z8mSMstsHdfN50nCl50y4zW73mG6t5hw9SIMdd6T-LfUaTRPQcxhbCcLJZQAshys43W9Uvjmo9ulKptxk5VI9PWPdD_iIXaXf0LI7oXO-iTZLRdAlBdsuHRQ7XsNfWM77',
    lastMessage: 'Regarding your blood test results...',
    lastMessageTime: '2m ago',
    unread: true,
    urgent: true,
    online: true,
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    role: 'General Surgeon',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsO3UZOnCOUwCAcc27hcyRZdFLeu2hX8iWvwUNTbe81E65mdZ1nsx9UrJISCqcw7vS_j_o2KMQQCZx1FYatcNftXUL6hhBfUA8lS35H0qaS2qK2lOIwMmuW1lA8MQzVFN94YIK4MHlIFig49OXfAKbjYAt1lLn_4Qyvwwr78vS178qT526di9wkzBxwI8q9l6GDg-DBCnKD5xv8CspQisSQGXqvoctQiamYriwrXich_Igj8Vnx8Zy2YgOSxqMKUt-jtJjAZsleamT',
    lastMessage: 'The follow-up scan has been scheduled for next Tuesday.',
    lastMessageTime: '1h ago',
    unread: false,
    urgent: false,
    online: false,
  },
  {
    id: 3,
    name: 'Billing Support',
    role: 'Clinic Support',
    avatar: null, // will show icon
    lastMessage: 'Your insurance claim #8821 has been processed.',
    lastMessageTime: '4h ago',
    unread: false,
    urgent: false,
    online: false,
  },
  {
    id: 4,
    name: 'Dr. Elena Rodriguez',
    role: 'Pediatrician',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAs5IP2Ul3MJLL4vazkZOzR8jCpIxeJHwFMV-IVXC5InLbFBncBL5gINDWygpOdc0sa3q57VFcNMq3vD8BS_M0Fuk_XHkZ2tBfZC-l89BBd5FdmxKaGr8sDoz59C8Ltn8D_j_uH9g83JSvreOSCD5igojPzXTiY4NTDAYyXHaUs-bfMxEqWkV_IV2flmgj_W5pOpAna4V-HPRrk-ckxqas53bW9II8jpXeZfCEcn7NuzSPJHvHNl4_tRhR-65XstB0Q_E_F8Og7YMWl',
    lastMessage: 'Thank you for the update. Keep monitoring your temperature.',
    lastMessageTime: 'Yesterday',
    unread: false,
    urgent: false,
    online: false,
  },
];

// Mock messages for Dr. Sarah Jenkins (id=1)
const mockMessages = {
  1: [
    {
      id: 1,
      sender: 'doctor',
      text: "Hello Alex, I've reviewed your latest lab results from this morning. Your cholesterol levels are looking much better, but I'd like to discuss the iron levels.",
      time: '09:14 AM',
      date: 'Oct 24',
    },
    {
      id: 2,
      sender: 'patient',
      text: "Thanks for the update, Dr. Jenkins. I've been feeling a bit fatigued lately, could that be related to the iron? I've attached my diet log from last week.",
      time: '09:22 AM',
      date: 'Oct 24',
      attachment: { name: 'Diet_Log_Oct.pdf', size: '1.2 MB', type: 'Medical Report', url: '#' },
    },
    {
      id: 3,
      sender: 'doctor',
      text: "Yes, fatigue is a common symptom of iron deficiency. I'm going to prescribe a supplement. Please check the 'Prescriptions' tab in an hour.",
      time: '09:45 AM',
      date: 'Oct 24',
      urgent: true,
    },
  ],
  2: [
    {
      id: 1,
      sender: 'doctor',
      text: 'The follow-up scan has been scheduled for next Tuesday at 10:00 AM.',
      time: '10:30 AM',
      date: 'Oct 23',
    },
    {
      id: 2,
      sender: 'patient',
      text: 'Thank you, I will be there.',
      time: '10:32 AM',
      date: 'Oct 23',
    },
  ],
};

const Messages = () => {
  const [conversations, setConversations] = useState(mockConversations);
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0]);
  const [messages, setMessages] = useState(mockMessages[1] || []);
  const [newMessage, setNewMessage] = useState('');
  const [filterText, setFilterText] = useState('');
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 768);
  const [showChat, setShowChat] = useState(false);
  const messagesEndRef = useRef(null);

  // Handle window resize for mobile view
  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
      if (window.innerWidth >= 768) setShowChat(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSelectConversation = (conv) => {
    setSelectedConversation(conv);
    setMessages(mockMessages[conv.id] || []);
    if (isMobileView) setShowChat(true);
    // Mark as read (update unread status)
    setConversations(prev =>
      prev.map(c => (c.id === conv.id ? { ...c, unread: false } : c))
    );
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    // In a real app, send to API and update messages
    const newMsg = {
      id: Date.now(),
      sender: 'patient',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: 'Today',
    };
    setMessages([...messages, newMsg]);
    setNewMessage('');
    // Update last message in conversation list
    setConversations(prev =>
      prev.map(c =>
        c.id === selectedConversation.id
          ? { ...c, lastMessage: newMessage, lastMessageTime: 'Just now' }
          : c
      )
    );
  };

  const handleBackToList = () => {
    setShowChat(false);
  };

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="messages-layout">
      <Sidebar />
      <div className="messages-main">
        <Navbar />
        <div className="messages-content">
          {/* Left panel: Conversations list */}
          <div className={`conversations-panel ${showChat && isMobileView ? 'hidden' : 'flex'}`}>
            <div className="conversations-header">
              <div className="header-title">
                <h1>Messages</h1>
                <div className="secure-badge">
                  <span className="material-symbols-outlined">verified_user</span>
                  <span>Secure</span>
                </div>
              </div>
              <div className="filter-input">
                <span className="material-symbols-outlined">filter_list</span>
                <input
                  type="text"
                  placeholder="Filter conversations..."
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                />
              </div>
            </div>
            <div className="conversations-list">
              {filteredConversations.map(conv => (
                <div
                  key={conv.id}
                  className={`conversation-item ${selectedConversation?.id === conv.id && !isMobileView ? 'active' : ''} ${conv.urgent ? 'urgent' : ''}`}
                  onClick={() => handleSelectConversation(conv)}
                >
                  <div className="avatar-wrapper">
                    {conv.avatar ? (
                      <img src={conv.avatar} alt={conv.name} className="avatar" />
                    ) : (
                      <div className="avatar-icon">
                        <span className="material-symbols-outlined">support_agent</span>
                      </div>
                    )}
                    <span className={`status-dot ${conv.online ? 'online' : 'offline'}`} />
                  </div>
                  <div className="conversation-info">
                    <div className="conversation-header">
                      <h3>{conv.name}</h3>
                      <span className="time">{conv.lastMessageTime}</span>
                    </div>
                    <p className="last-message">{conv.lastMessage}</p>
                    {conv.unread && <span className="unread-dot" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel: Chat area */}
          <div className={`chat-panel ${!showChat && isMobileView ? 'hidden' : 'flex'}`}>
            {selectedConversation && (
              <>
                <div className="chat-header">
                  <div className="back-button" onClick={handleBackToList}>
                    <span className="material-symbols-outlined">arrow_back</span>
                  </div>
                  <div className="doctor-info">
                    <div className="avatar-wrapper small">
                      {selectedConversation.avatar ? (
                        <img src={selectedConversation.avatar} alt={selectedConversation.name} className="avatar" />
                      ) : (
                        <div className="avatar-icon">
                          <span className="material-symbols-outlined">support_agent</span>
                        </div>
                      )}
                      <span className={`status-dot ${selectedConversation.online ? 'online' : 'offline'}`} />
                    </div>
                    <div>
                      <div className="name-tag">
                        <h2>{selectedConversation.name}</h2>
                        <span className="role-badge">{selectedConversation.role}</span>
                      </div>
                      <p className="role-description">Always Secure</p>
                    </div>
                  </div>
                  <div className="chat-actions">
                    <button className="action-btn urgent-btn">
                      <span className="material-symbols-outlined">flag</span>
                      <span>Mark as Urgent</span>
                    </button>
                    <button className="action-btn icon-btn">
                      <span className="material-symbols-outlined">videocam</span>
                    </button>
                    <button className="action-btn icon-btn">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </div>
                </div>
                <div className="chat-messages">
                  {messages.map((msg, idx) => (
                    <div key={msg.id} className={`message-group ${msg.sender === 'patient' ? 'outgoing' : 'incoming'}`}>
                      {msg.sender === 'doctor' && (
                        <img src={selectedConversation.avatar} alt="" className="message-avatar" />
                      )}
                      <div className="message-bubble-wrapper">
                        <div className={`message-bubble ${msg.urgent ? 'urgent' : ''}`}>
                          {msg.text && <p>{msg.text}</p>}
                          {msg.attachment && (
                            <div className="attachment">
                              <div className="attachment-icon">
                                <span className="material-symbols-outlined">description</span>
                              </div>
                              <div>
                                <p className="attachment-name">{msg.attachment.name}</p>
                                <p className="attachment-meta">{msg.attachment.size} • {msg.attachment.type}</p>
                              </div>
                              <a href={msg.attachment.url} className="download-link">
                                <span className="material-symbols-outlined">download</span>
                              </a>
                            </div>
                          )}
                        </div>
                        <span className="message-time">{msg.time}</span>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                <form className="chat-input-form" onSubmit={handleSendMessage}>
                  <div className="input-container">
                    <textarea
                      rows="1"
                      placeholder="Type a secure message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <div className="input-actions">
                      <button type="button" className="input-btn">
                        <span className="material-symbols-outlined">attach_file</span>
                      </button>
                      <button type="button" className="input-btn">
                        <span className="material-symbols-outlined">image</span>
                      </button>
                      <button type="button" className="input-btn">
                        <span className="material-symbols-outlined">mic</span>
                      </button>
                      <div className="divider" />
                      <button type="button" className="input-btn urgent-flag">
                        <span className="material-symbols-outlined">notification_important</span>
                        <span>Urgent</span>
                      </button>
                      <button type="submit" className="send-btn">
                        <span className="material-symbols-outlined">send</span>
                      </button>
                    </div>
                  </div>
                  <div className="encryption-badge">
                    <span className="material-symbols-outlined">lock</span>
                    <p>End-to-end encrypted medical communication</p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;