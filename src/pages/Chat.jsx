import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  Mic, 
  MicOff, 
  Image, 
  FileText, 
  Trash2, 
  Bot, 
  User,
  Volume2,
  VolumeX,
  Download,
  Upload,
  Loader,
  RefreshCw,
  Copy
} from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { useOcean } from '../contexts/OceanContext.jsx'
import toast from 'react-hot-toast'

const Chat = () => {
  const { t } = useLanguage()
  const { isUnderwater } = useOcean()
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const fileInputRef = useRef(null)
  const mediaRecorderRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const exampleQueries = [
    t('chat.example1'),
    t('chat.example2'),
    t('chat.example3')
  ]

  const handleSendMessage = async (message = inputValue) => {
    if (!message.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message,
      timestamp: new Date(),
      image: selectedImage
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setSelectedImage(null)
    setIsLoading(true)

    try {
      // Try to connect to backend first
      const response = await fetch('http://localhost:8000/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: message }),
        signal: AbortSignal.timeout(5000) // 5 second timeout
      })

      if (!response.ok) {
        throw new Error('Backend not responding')
      }

      const data = await response.json()
      
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: data.summary || data.answer || 'Response received from backend',
        data: data.data,
        sqlQuery: data.sql_query,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
      toast.success('Response received from backend')
    } catch (error) {
      console.log('Backend not available, using mock response:', error.message)
      
      // Generate intelligent mock response based on the question
      const mockResponse = generateMockResponse(message)
      
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: mockResponse.content,
        data: mockResponse.data,
        sqlQuery: mockResponse.sqlQuery,
        timestamp: new Date(),
        isMockResponse: true
      }

      setMessages(prev => [...prev, botMessage])
      toast.info('Demo mode: Using mock ocean data')
    } finally {
      setIsLoading(false)
    }
  }

  const generateMockResponse = (question) => {
    const lowerQuestion = question.toLowerCase()
    
    // Deep measurements query
    if (lowerQuestion.includes('deepest') || lowerQuestion.includes('deep')) {
      return {
        content: "Here's data from the deepest ocean measurements (4000m+ depth):",
        data: [
          { depth: '4500m', temperature: '1.2°C', salinity: '34.8 PSU', pressure: '450 bar', location: 'Mariana Trench' },
          { depth: '4200m', temperature: '1.5°C', salinity: '34.7 PSU', pressure: '420 bar', location: 'Pacific Abyss' },
          { depth: '4800m', temperature: '0.8°C', salinity: '34.9 PSU', pressure: '480 bar', location: 'Challenger Deep' }
        ],
        sqlQuery: "SELECT * FROM ocean_data WHERE depth > 4000 ORDER BY depth DESC LIMIT 10;"
      }
    }
    
    // Salinity queries
    if (lowerQuestion.includes('salinity')) {
      const year = lowerQuestion.match(/\b(20\d{2})\b/)?.[1] || '2024'
      return {
        content: `Average salinity data for ${year}:`,
        data: [
          { year: year, avg_salinity: '34.7 PSU', min_salinity: '33.2 PSU', max_salinity: '36.1 PSU', samples: '15,420' },
          { region: 'Pacific', salinity: '34.8 PSU', trend: '+0.1 PSU/year' },
          { region: 'Atlantic', salinity: '34.6 PSU', trend: '+0.05 PSU/year' },
          { region: 'Indian', salinity: '34.9 PSU', trend: '+0.08 PSU/year' }
        ],
        sqlQuery: `SELECT AVG(salinity) as avg_salinity, MIN(salinity) as min_salinity, MAX(salinity) as max_salinity FROM ocean_data WHERE year = ${year};`
      }
    }
    
    // Temperature queries
    if (lowerQuestion.includes('temperature') || lowerQuestion.includes('temp')) {
      return {
        content: "Current ocean temperature data:",
        data: [
          { depth: 'Surface', temperature: '22.5°C', trend: '+0.3°C/year', region: 'Global Average' },
          { depth: '100m', temperature: '18.2°C', trend: '+0.2°C/year', region: 'Mixed Layer' },
          { depth: '500m', temperature: '8.7°C', trend: '+0.1°C/year', region: 'Thermocline' },
          { depth: '1000m', temperature: '4.2°C', trend: 'Stable', region: 'Deep Ocean' }
        ],
        sqlQuery: "SELECT depth_range, AVG(temperature) as avg_temp, STDDEV(temperature) as temp_variance FROM ocean_data GROUP BY depth_range ORDER BY depth_range;"
      }
    }
    
    // Float location queries
    if (lowerQuestion.includes('float') || lowerQuestion.includes('equator')) {
      return {
        content: "Argo float locations near the equator:",
        data: [
          { float_id: 'ARGO_001', latitude: '0.2°N', longitude: '180.5°E', depth: '2000m', status: 'Active' },
          { float_id: 'ARGO_002', latitude: '0.1°S', longitude: '120.3°W', depth: '1500m', status: 'Active' },
          { float_id: 'ARGO_003', latitude: '0.5°N', longitude: '60.7°E', depth: '1000m', status: 'Active' }
        ],
        sqlQuery: "SELECT float_id, latitude, longitude, max_depth, status FROM argo_floats WHERE ABS(latitude) < 1.0 AND status = 'Active';"
      }
    }
    
    // Default response
    return {
      content: `I understand you're asking about "${question}". Here's some relevant ocean data:`,
      data: [
        { parameter: 'Temperature', value: '22.5°C', unit: 'Celsius', location: 'Surface' },
        { parameter: 'Salinity', value: '34.7 PSU', unit: 'Practical Salinity Units', location: 'Global Average' },
        { parameter: 'Pressure', value: '1.0 bar', unit: 'Atmospheres', location: 'Surface' },
        { parameter: 'Depth', value: '0-4000m', unit: 'Meters', location: 'Ocean Range' }
      ],
      sqlQuery: "SELECT * FROM ocean_data WHERE parameter LIKE '%" + question.split(' ')[0] + "%' LIMIT 5;"
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleExampleClick = (example) => {
    setInputValue(example)
    inputRef.current?.focus()
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setSelectedImage(event.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaRecorderRef.current = new MediaRecorder(stream)
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        // Handle audio data - could send to speech-to-text API
        console.log('Audio data available:', event.data)
      }
      
      mediaRecorderRef.current.onstop = () => {
        // Process recorded audio
        setIsRecording(false)
        toast.success('Audio recorded! (Speech-to-text integration needed)')
      }
      
      mediaRecorderRef.current.start()
      setIsRecording(true)
      toast.success('Recording started...')
    } catch (error) {
      console.error('Error accessing microphone:', error)
      toast.error('Microphone access denied')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop()
    }
  }

  const clearChat = () => {
    setMessages([])
    toast.success('Chat cleared')
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard')
  }

  const downloadData = (data) => {
    const jsonData = JSON.stringify(data, null, 2)
    const blob = new Blob([jsonData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ocean-data.json'
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Data downloaded')
  }

  const downloadChat = () => {
    const chatData = {
      messages: messages,
      timestamp: new Date().toISOString(),
      language: t('nav.language')
    }
    
    const blob = new Blob([JSON.stringify(chatData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ocean-chat-history.json'
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Chat history downloaded')
  }

  return (
    <div className={`chat-page ${isUnderwater ? 'underwater' : 'surface'}`}>
      <div className="chat-container">
        {/* Chat Header */}
        <motion.div 
          className="chat-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="header-content">
            <div className="header-title">
              <Bot size={32} />
              <h1>{t('chat.title')}</h1>
            </div>
            <div className="header-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => setAudioEnabled(!audioEnabled)}
                title={audioEnabled ? 'Disable Audio' : 'Enable Audio'}
              >
                {audioEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              <button 
                className="btn btn-secondary"
                onClick={downloadChat}
                title="Download Chat"
                disabled={messages.length === 0}
              >
                <Download size={18} />
              </button>
              <button 
                className="btn btn-secondary"
                onClick={clearChat}
                title="Clear Chat"
                disabled={messages.length === 0}
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Messages Area */}
        <div className="messages-container">
          <AnimatePresence>
            {messages.length === 0 ? (
              <motion.div 
                className="welcome-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div className="welcome-content">
                  <Bot size={48} />
                  <h3>Welcome to Ocean Chat</h3>
                  <p>{t('chat.placeholder')}</p>
                  
                  <div className="example-queries">
                    <h4>{t('chat.examples')}</h4>
                    <div className="example-list">
                      {exampleQueries.map((example, index) => (
                        <motion.button
                          key={index}
                          className="example-query"
                          onClick={() => handleExampleClick(example)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {example}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="messages-list">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    className={`message ${message.type}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="message-avatar">
                      {message.type === 'user' ? <User size={20} /> : <Bot size={20} />}
                    </div>
                    <div className="message-content">
                      {message.image && (
                        <div className="message-image">
                          <img src={message.image} alt="Uploaded" />
                        </div>
                      )}
                      <div className="message-text">
                        {message.content}
                        {message.isMockResponse && (
                          <div className="mock-indicator">
                            <span className="demo-badge">Demo Mode</span>
                          </div>
                        )}
                      </div>
                      
                      {message.data && message.data.length > 0 && (
                        <div className="message-data">
                          <div className="data-header">
                            <span>Data Results ({message.data.length} records)</span>
                            <div className="data-actions">
                              <button 
                                onClick={() => copyToClipboard(JSON.stringify(message.data, null, 2))}
                                title="Copy data"
                              >
                                <Copy size={16} />
                              </button>
                              <button 
                                onClick={() => downloadData(message.data)}
                                title="Download data"
                              >
                                <Download size={16} />
                              </button>
                            </div>
                          </div>
                          <div className="data-preview">
                            {message.data.slice(0, 3).map((row, index) => (
                              <div key={index} className="data-row">
                                {Object.entries(row).slice(0, 4).map(([key, value]) => (
                                  <div key={key} className="data-cell">
                                    <span className="data-key">{key}:</span>
                                    <span className="data-value">{value}</span>
                                  </div>
                                ))}
                              </div>
                            ))}
                            {message.data.length > 3 && (
                              <div className="data-more">
                                ... and {message.data.length - 3} more records
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                      
                      {message.sqlQuery && (
                        <div className="message-sql">
                          <div className="sql-header">
                            <span>SQL Query</span>
                            <button 
                              onClick={() => copyToClipboard(message.sqlQuery)}
                              title="Copy SQL"
                            >
                              <Copy size={16} />
                            </button>
                          </div>
                          <pre className="sql-code">{message.sqlQuery}</pre>
                        </div>
                      )}
                      
                      <div className="message-time">
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {isLoading && (
                  <motion.div
                    className="message bot loading"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="message-avatar">
                      <Bot size={20} />
                    </div>
                    <div className="message-content">
                      <div className="message-text">
                        <Loader className="loading-spinner" size={16} />
                        {t('chat.thinking')}
                      </div>
                    </div>
                  </motion.div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <motion.div 
          className="input-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {selectedImage && (
            <motion.div 
              className="image-preview"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <img src={selectedImage} alt="Preview" />
              <button 
                className="remove-image"
                onClick={() => setSelectedImage(null)}
              >
                ×
              </button>
            </motion.div>
          )}
          
          <div className="input-area">
            <div className="input-actions">
              <button 
                className="input-btn"
                onClick={() => fileInputRef.current?.click()}
                title="Upload Image"
              >
                <Image size={20} />
              </button>
              
              <motion.button 
                className={`input-btn ${isRecording ? 'recording' : ''}`}
                onClick={isRecording ? stopRecording : startRecording}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title={isRecording ? 'Stop Recording' : 'Start Recording'}
              >
                {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
              </motion.button>
            </div>
            
            <div className="input-field">
              <textarea
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t('chat.placeholder')}
                className="chat-input"
                rows={1}
                disabled={isLoading}
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim() || isLoading}
                className="send-btn"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />
        </motion.div>
      </div>
    </div>
  )
}

export default Chat