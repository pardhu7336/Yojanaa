import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom'
import schemesData from '../schemes.js'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>🏛️ YojnaMind - AI-Powered Government Scheme Discovery</h1>
          <p>Bridging Citizens and Government Services through Intelligent Technology</p>
        </header>
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/schemes" element={<SchemesPage />} />
            <Route path="/chat" element={<ChatPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

function HomePage() {
  const navigate = useNavigate();

  const handleSearchClick = () => {
    navigate('/schemes');
  };

  const handleChatClick = () => {
    navigate('/chat');
  };

  const handleIVRClick = () => {
    alert('IVR Support: Call +91-XXX-XXXX for voice assistance');
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <h2>Discover Government Schemes with AI</h2>
        <p>Find the perfect government scheme for your needs using our intelligent search</p>
        <div className="features">
          <div className="feature-card" onClick={handleSearchClick}>
            <h3>🔍 Smart Search</h3>
            <p>AI-powered scheme discovery</p>
            <button className="feature-btn">Explore Schemes</button>
          </div>
          <div className="feature-card" onClick={handleChatClick}>
            <h3>🤖 AI Assistant</h3>
            <p>Get personalized recommendations</p>
            <button className="feature-btn">Start Chat</button>
          </div>
          <div className="feature-card" onClick={handleIVRClick}>
            <h3>📞 IVR Support</h3>
            <p>Access via phone calls</p>
            <button className="feature-btn">Call Support</button>
          </div>
        </div>
        
        <div className="quick-actions">
          <Link to="/schemes" className="action-btn primary">Browse All Schemes</Link>
          <Link to="/chat" className="action-btn secondary">Ask AI Assistant</Link>
        </div>
      </div>
    </div>
  )
}

function SchemesPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filteredSchemes, setFilteredSchemes] = React.useState([]);
  const [selectedScheme, setSelectedScheme] = React.useState(null);
  const [isSearching, setIsSearching] = React.useState(false);

  // Advanced AI-powered search function with intelligent scoring
  const performAISearch = (query) => {
    if (!query.trim()) {
      setFilteredSchemes([]);
      return;
    }

    setIsSearching(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      const searchTerms = query.toLowerCase().split(' ').filter(term => term.length > 2);
      const synonyms = {
        'farmer': ['agriculture', 'crop', 'farming', 'kisan', 'cultivation'],
        'health': ['medical', 'hospital', 'treatment', 'insurance', 'wellness'],
        'employment': ['job', 'work', 'career', 'skill', 'training'],
        'education': ['school', 'college', 'study', 'scholarship', 'learning'],
        'housing': ['home', 'house', 'residence', 'shelter', 'accommodation'],
        'women': ['female', 'girl', 'lady', 'woman'],
        'loan': ['credit', 'finance', 'funding', 'money', 'assistance'],
        'pension': ['retirement', 'elderly', 'old age', 'senior'],
        'disability': ['handicap', 'special needs', 'differently abled'],
        'student': ['education', 'college', 'university', 'school']
      };

      const results = schemesData.map(scheme => {
        const schemeText = `${scheme.title} ${scheme.description} ${scheme.category} ${scheme.state} ${scheme.tags.join(' ')} ${scheme.ministry}`.toLowerCase();
        
        let score = 0;
        let matchedTerms = [];

        // Direct term matching (highest priority)
        searchTerms.forEach(term => {
          if (schemeText.includes(term)) {
            score += 10;
            matchedTerms.push(term);
          }
        });

        // Synonym matching
        searchTerms.forEach(term => {
          if (synonyms[term]) {
            synonyms[term].forEach(synonym => {
              if (schemeText.includes(synonym)) {
                score += 8;
                matchedTerms.push(synonym);
              }
            });
          }
        });

        // Category matching
        searchTerms.forEach(term => {
          if (scheme.category.toLowerCase().includes(term)) {
            score += 6;
          }
        });

        // State matching
        searchTerms.forEach(term => {
          if (scheme.state.toLowerCase().includes(term)) {
            score += 4;
          }
        });

        // Tag matching
        scheme.tags.forEach(tag => {
          searchTerms.forEach(term => {
            if (tag.toLowerCase().includes(term)) {
              score += 3;
            }
          });
        });

        // Title relevance (bonus for title matches)
        searchTerms.forEach(term => {
          if (scheme.title.toLowerCase().includes(term)) {
            score += 5;
          }
        });

        return { ...scheme, score, matchedTerms };
      })
      .filter(scheme => scheme.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);

      setFilteredSchemes(results);
      setIsSearching(false);
    }, 1000);
  };

  const handleSearch = () => {
    performAISearch(searchQuery);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const showSchemeDetails = (scheme) => {
    setSelectedScheme(scheme);
  };

  const closeSchemeDetails = () => {
    setSelectedScheme(null);
  };

  return (
    <div className="schemes-page">
      <div className="page-header">
        <button onClick={() => navigate('/')} className="back-btn">← Back to Home</button>
        <h2>🤖 AI-Powered Scheme Search</h2>
        <p>Search through {schemesData.length}+ government schemes with intelligent matching</p>
      </div>
      
      <div className="search-section">
        <input 
          type="text" 
          placeholder="Try: 'farmer loan', 'health insurance', 'women employment'..." 
          className="search-input" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="search-btn" onClick={handleSearch} disabled={isSearching}>
          {isSearching ? '🔍 Searching...' : 'Search'}
        </button>
      </div>

      {isSearching && (
        <div className="ai-processing">
          <div className="ai-loader">🤖 AI is analyzing your query...</div>
        </div>
      )}
      
      {filteredSchemes.length > 0 && (
        <div className="search-results">
          <h3>🎯 AI Found {filteredSchemes.length} Matching Schemes:</h3>
          <div className="ai-insights">
            <p>🤖 AI Analysis: Found schemes based on intelligent keyword matching and relevance scoring</p>
          </div>
          <div className="scheme-list">
            {filteredSchemes.map((scheme, index) => (
              <div key={scheme.id} className={`scheme-item ${index < 3 ? 'top-result' : ''}`}>
                <div className="scheme-header">
                  <h3>{scheme.title}</h3>
                  <div className="scheme-badges">
                    <span className="scheme-badge">{scheme.schemeType}</span>
                    <span className="ai-confidence">AI Score: {scheme.score}</span>
                  </div>
                </div>
                <p>{scheme.description}</p>
                <div className="scheme-meta">
                  <span className="meta-item">📍 {scheme.state}</span>
                  <span className="meta-item">🏷️ {scheme.category}</span>
                  <span className="meta-item">💰 {scheme.benefitType}</span>
                </div>
                {scheme.matchedTerms && scheme.matchedTerms.length > 0 && (
                  <div className="matched-terms">
                    <span className="matched-label">🎯 Matched: </span>
                    {scheme.matchedTerms.slice(0, 3).map((term, idx) => (
                      <span key={idx} className="matched-term">{term}</span>
                    ))}
                    {scheme.matchedTerms.length > 3 && (
                      <span className="more-terms">+{scheme.matchedTerms.length - 3} more</span>
                    )}
                  </div>
                )}
                <button className="scheme-btn" onClick={() => showSchemeDetails(scheme)}>
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {searchQuery && !isSearching && filteredSchemes.length === 0 && (
        <div className="no-results">
          <h3>🤔 No schemes found for "{searchQuery}"</h3>
          <p>Try different keywords like: farmer, health, education, employment, housing</p>
        </div>
      )}

      {!searchQuery && (
        <div className="featured-schemes">
          <h3>🌟 Featured Schemes</h3>
          <div className="scheme-list">
            {schemesData.slice(0, 4).map((scheme) => (
              <div key={scheme.id} className="scheme-item">
                <div className="scheme-header">
                  <h3>{scheme.title}</h3>
                  <span className="scheme-badge">{scheme.schemeType}</span>
                </div>
                <p>{scheme.description}</p>
                <div className="scheme-meta">
                  <span className="meta-item">📍 {scheme.state}</span>
                  <span className="meta-item">🏷️ {scheme.category}</span>
                </div>
                <button className="scheme-btn" onClick={() => showSchemeDetails(scheme)}>
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedScheme && (
        <div className="scheme-modal">
          <div className="modal-content">
            <button className="close-btn" onClick={closeSchemeDetails}>×</button>
            <h2>{selectedScheme.title}</h2>
            <div className="scheme-details">
              <p><strong>Description:</strong> {selectedScheme.description}</p>
              <p><strong>State:</strong> {selectedScheme.state}</p>
              <p><strong>Category:</strong> {selectedScheme.category}</p>
              <p><strong>Ministry:</strong> {selectedScheme.ministry}</p>
              <p><strong>Benefit Type:</strong> {selectedScheme.benefitType}</p>
              
              {selectedScheme.details && (
                <div className="detailed-info">
                  <h4>Benefits:</h4>
                  <ul>
                    {selectedScheme.details.benefits?.tangible?.map((benefit, index) => (
                      <li key={index}>{benefit}</li>
                    ))}
                  </ul>
                  
                  <h4>Eligibility:</h4>
                  <ul>
                    {selectedScheme.details.eligibility?.map((criteria, index) => (
                      <li key={index}>{criteria}</li>
                    ))}
                  </ul>
                  
                  <h4>Required Documents:</h4>
                  <ul>
                    {selectedScheme.details.documents?.map((doc, index) => (
                      <li key={index}>{doc}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ChatPage() {
  const navigate = useNavigate();
  const [message, setMessage] = React.useState('');
  const [messages, setMessages] = React.useState([
    { text: "Welcome! How can I help you find the right government scheme?", sender: "ai" }
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, { text: message, sender: "user" }]);
      const userMessage = message.toLowerCase();
      setMessage('');
      
      // Advanced AI-powered response with context understanding
      setTimeout(() => {
        let aiResponse = "";
        let suggestions = [];
        
        // Advanced keyword detection with context
        const keywords = {
          'farmer': ['agriculture', 'crop', 'farming', 'kisan', 'cultivation', 'land', 'irrigation'],
          'health': ['medical', 'hospital', 'treatment', 'insurance', 'wellness', 'doctor', 'medicine'],
          'employment': ['job', 'work', 'career', 'skill', 'training', 'employment', 'unemployment'],
          'education': ['school', 'college', 'study', 'scholarship', 'learning', 'student', 'university'],
          'housing': ['home', 'house', 'residence', 'shelter', 'accommodation', 'construction'],
          'women': ['female', 'girl', 'lady', 'woman', 'mother', 'daughter'],
          'elderly': ['pension', 'retirement', 'old age', 'senior', 'elderly'],
          'disability': ['handicap', 'special needs', 'differently abled', 'disabled'],
          'loan': ['credit', 'finance', 'funding', 'money', 'assistance', 'subsidy']
        };

        // Detect primary category
        let primaryCategory = null;
        let confidence = 0;
        
        Object.keys(keywords).forEach(category => {
          const matches = keywords[category].filter(keyword => userMessage.includes(keyword)).length;
          if (matches > confidence) {
            confidence = matches;
            primaryCategory = category;
          }
        });

        if (primaryCategory === 'farmer') {
          const farmerSchemes = schemesData.filter(s => 
            s.category === 'Agriculture' || 
            s.title.toLowerCase().includes('kisan') ||
            s.tags.some(tag => tag.toLowerCase().includes('farmer'))
          ).slice(0, 4);
          
          aiResponse = `🌾 **Agriculture & Farming Schemes**\n\nI found ${farmerSchemes.length} highly relevant schemes for farmers:\n\n`;
          farmerSchemes.forEach((scheme, index) => {
            aiResponse += `**${index + 1}. ${scheme.title}**\n`;
            aiResponse += `📍 ${scheme.state} | 💰 ${scheme.benefitType}\n`;
            aiResponse += `${scheme.description.substring(0, 100)}...\n\n`;
          });
          suggestions = ['PM-KISAN benefits', 'Crop insurance', 'Agricultural loans', 'Irrigation schemes'];
          
        } else if (primaryCategory === 'health') {
          const healthSchemes = schemesData.filter(s => 
            s.category === 'Health' || 
            s.title.toLowerCase().includes('health') ||
            s.title.toLowerCase().includes('medical') ||
            s.title.toLowerCase().includes('ayushman')
          ).slice(0, 4);
          
          aiResponse = `🏥 **Health & Medical Schemes**\n\nI found ${healthSchemes.length} health-related schemes:\n\n`;
          healthSchemes.forEach((scheme, index) => {
            aiResponse += `**${index + 1}. ${scheme.title}**\n`;
            aiResponse += `📍 ${scheme.state} | 💰 ${scheme.benefitType}\n`;
            aiResponse += `${scheme.description.substring(0, 100)}...\n\n`;
          });
          suggestions = ['Ayushman Bharat', 'Health insurance', 'Medical treatment', 'Hospital benefits'];
          
        } else if (primaryCategory === 'employment') {
          const jobSchemes = schemesData.filter(s => 
            s.category === 'Employment' || 
            s.title.toLowerCase().includes('employment') ||
            s.title.toLowerCase().includes('skill') ||
            s.title.toLowerCase().includes('training')
          ).slice(0, 4);
          
          aiResponse = `💼 **Employment & Skill Development**\n\nI found ${jobSchemes.length} employment schemes:\n\n`;
          jobSchemes.forEach((scheme, index) => {
            aiResponse += `**${index + 1}. ${scheme.title}**\n`;
            aiResponse += `📍 ${scheme.state} | 💰 ${scheme.benefitType}\n`;
            aiResponse += `${scheme.description.substring(0, 100)}...\n\n`;
          });
          suggestions = ['Skill development', 'Job training', 'Employment guarantee', 'Entrepreneurship'];
          
        } else if (primaryCategory === 'women') {
          const womenSchemes = schemesData.filter(s => 
            s.targetGender === 'Female' || 
            s.title.toLowerCase().includes('women') ||
            s.title.toLowerCase().includes('female')
          ).slice(0, 4);
          
          aiResponse = `👩 **Women Empowerment Schemes**\n\nI found ${womenSchemes.length} women-specific schemes:\n\n`;
          womenSchemes.forEach((scheme, index) => {
            aiResponse += `**${index + 1}. ${scheme.title}**\n`;
            aiResponse += `📍 ${scheme.state} | 💰 ${scheme.benefitType}\n`;
            aiResponse += `${scheme.description.substring(0, 100)}...\n\n`;
          });
          suggestions = ['Women employment', 'Skill training for women', 'Women entrepreneurship', 'Maternity benefits'];
          
        } else {
          // General intelligent response
          const totalSchemes = schemesData.length;
          const categories = [...new Set(schemesData.map(s => s.category))];
          const states = [...new Set(schemesData.map(s => s.state))];
          
          aiResponse = `🤖 **AI Government Scheme Assistant**\n\nI have access to **${totalSchemes}+ government schemes** across **${categories.length} categories** in **${states.length} states**.\n\n**How can I help you?**\n\n`;
          aiResponse += `• 🌾 **Agriculture**: PM-KISAN, crop insurance, farming loans\n`;
          aiResponse += `• 🏥 **Health**: Ayushman Bharat, medical insurance\n`;
          aiResponse += `• 💼 **Employment**: Skill development, job training\n`;
          aiResponse += `• 👩 **Women**: Women-specific benefits and schemes\n`;
          aiResponse += `• 🏠 **Housing**: PM Awas Yojana, housing assistance\n`;
          aiResponse += `• 🎓 **Education**: Scholarships, student benefits\n\n`;
          aiResponse += `**Try asking:** "I'm a farmer", "health insurance", "women employment", "housing loan"`;
          suggestions = ['Farmer schemes', 'Health insurance', 'Employment opportunities', 'Women benefits'];
        }
        
        aiResponse += `\n\n**💡 Pro Tip:** Use the search feature for more detailed results!`;
        
        setMessages(prev => [...prev, { 
          text: aiResponse, 
          sender: "ai" 
        }]);
      }, 1200);
    }
  };

  return (
    <div className="chat-page">
      <div className="page-header">
        <button onClick={() => navigate('/')} className="back-btn">← Back to Home</button>
        <h2>AI Assistant</h2>
        <p>Chat with our AI assistant to get personalized scheme recommendations</p>
      </div>
      
      <div className="chat-interface">
        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              <p>{msg.text}</p>
            </div>
          ))}
        </div>
        <div className="chat-input">
          <input 
            type="text" 
            placeholder="Ask about schemes..." 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <button onClick={handleSendMessage}>Send</button>
        </div>
      </div>
    </div>
  )
}

export default App
