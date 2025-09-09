import React, { useState, useEffect } from 'react'

function Home() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('React 18 + Vite 開發體驗超棒！🚀')
  const [isLoaded, setIsLoaded] = useState(false)
  
  const features = [
    { icon: '⚡', title: '極速開發', desc: 'HMR 熱更新，秒級重載' },
    { icon: '🎯', title: '精準構建', desc: '只構建變更的部分' },
    { icon: '📦', title: '優化打包', desc: '自動代碼分割和懶加載' },
    { icon: '🔧', title: '豐富生態', desc: '完整的插件和工具鏈' }
  ]

  useEffect(() => {
    setIsLoaded(true)
    console.log('React 首頁組件已掛載！')
  }, [])

  const handleIncrement = () => {
    setCount(prev => prev + 1)
  }

  const handleDecrement = () => {
    setCount(prev => prev - 1)
  }

  const handleReset = () => {
    setCount(0)
  }

  const getCountColor = () => {
    if (count > 0) return '#4CAF50'
    if (count < 0) return '#f44336'
    return '#6c757d'
  }

  const getCountBackground = () => {
    if (count > 0) return '#e8f5e8'
    if (count < 0) return '#ffeaea'
    return '#f8f9fa'
  }

  return (
    <div className={`home fade-in ${isLoaded ? 'loaded' : ''}`}>
      <div className="welcome-section">
        <h3>🏠 React 應用首頁</h3>
        <p className="intro">{message}</p>
      </div>

      <div className="card">
        <h4 className="card-title">🎮 互動式計數器</h4>
        <div className="counter-display">
          <span className="count-label">當前計數:</span>
          <div 
            className="count-value"
            style={{
              color: getCountColor(),
              background: getCountBackground(),
              fontSize: '32px',
              fontWeight: 'bold',
              padding: '15px 25px',
              borderRadius: '8px',
              margin: '10px',
              display: 'inline-block',
              minWidth: '80px'
            }}
          >
            {count}
          </div>
        </div>
        
        <div className="button-group">
          <button onClick={handleDecrement} className="btn btn-danger">
            ➖ 減少
          </button>
          <button onClick={handleReset} className="btn btn-secondary">
            🔄 重置
          </button>
          <button onClick={handleIncrement} className="btn btn-success">
            ➕ 增加
          </button>
        </div>
      </div>

      <div className="card">
        <h4 className="card-title">⭐ Vite 核心特色</h4>
        <div className="grid grid-2">
          {features.map((feature, index) => (
            <div key={index} className="feature-card" style={{
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div className="feature-icon" style={{ fontSize: '32px', marginBottom: '10px' }}>
                {feature.icon}
              </div>
              <h5 style={{ color: '#61dafb', margin: '10px 0' }}>{feature.title}</h5>
              <p style={{ color: '#666', fontSize: '14px' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h4 className="card-title">📊 運行狀態</h4>
        <div className="grid grid-3">
          <div className="stat-item" style={{
            background: '#e3f2fd',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div className="stat-value" style={{ fontSize: '24px', fontWeight: 'bold', color: '#1976d2' }}>18</div>
            <div className="stat-label" style={{ color: '#666', fontSize: '14px' }}>React 版本</div>
          </div>
          <div className="stat-item" style={{
            background: '#e8f5e9',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div className="stat-value" style={{ fontSize: '24px', fontWeight: 'bold', color: '#4caf50' }}>4.x</div>
            <div className="stat-label" style={{ color: '#666', fontSize: '14px' }}>Vite 版本</div>
          </div>
          <div className="stat-item" style={{
            background: '#fff3e0',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div className="stat-value" style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff9800' }}>5174</div>
            <div className="stat-label" style={{ color: '#666', fontSize: '14px' }}>運行端口</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
