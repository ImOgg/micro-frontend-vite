import React, { useState, useEffect } from 'react'

function About() {
  const [activeTab, setActiveTab] = useState('overview')
  const [animationClass, setAnimationClass] = useState('')

  const techStack = [
    { 
      name: 'React 18', 
      description: '用於構建用戶界面的 JavaScript 庫', 
      icon: '⚛️',
      color: '#61dafb'
    },
    { 
      name: 'Vite', 
      description: '次世代的前端構建工具', 
      icon: '⚡',
      color: '#646cff'
    },
    { 
      name: 'Single-SPA', 
      description: '微前端框架，用於應用編排', 
      icon: '🏗️',
      color: '#ff6b6b'
    },
    { 
      name: 'React Router', 
      description: 'React 的聲明式路由庫', 
      icon: '🧭',
      color: '#ca4245'
    }
  ]

  const advantages = [
    { title: '🔄 獨立部署', desc: '每個微前端可以獨立開發、測試和部署' },
    { title: '🧩 技術多樣性', desc: '不同團隊可以使用不同的技術棧' },
    { title: '👥 團隊自主', desc: '提高團隊的自主性和開發效率' },
    { title: '📈 漸進升級', desc: '可以逐步升級老舊系統' },
    { title: '🚀 快速迭代', desc: 'Vite 提供極速的開發體驗' },
    { title: '🔧 靈活配置', desc: '豐富的插件系統和配置選項' }
  ]

  const performanceData = {
    buildTime: '< 200ms',
    hmrTime: '< 50ms',
    bundleSize: '< 100kb',
    startupTime: '< 500ms'
  }

  useEffect(() => {
    setAnimationClass('fade-in')
  }, [])

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setAnimationClass('fade-in')
    setTimeout(() => setAnimationClass(''), 600)
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="tab-content">
            <h4>🎯 專案概述</h4>
            <p>
              這個 React 應用展示了如何在微前端架構中整合 React 18 和 Vite。
              它作為一個獨立的微前端應用運行，同時能夠無縫地整合到主應用框架中。
            </p>
            <p>
              透過 Single-SPA 框架，我們實現了不同技術棧之間的協調工作，
              讓 Vue 和 React 應用能夠在同一個頁面中和諧共存。
            </p>
          </div>
        )
      
      case 'tech':
        return (
          <div className="tab-content">
            <h4>🛠️ 技術棧詳情</h4>
            <div className="grid grid-2">
              {techStack.map((tech, index) => (
                <div key={index} className="tech-item" style={{ 
                  border: `2px solid ${tech.color}`,
                  borderRadius: '8px',
                  padding: '20px',
                  textAlign: 'center'
                }}>
                  <div className="tech-icon" style={{ color: tech.color, fontSize: '32px', marginBottom: '10px' }}>
                    {tech.icon}
                  </div>
                  <h5 style={{ color: tech.color, margin: '10px 0' }}>{tech.name}</h5>
                  <p style={{ color: '#666', fontSize: '14px' }}>{tech.description}</p>
                </div>
              ))}
            </div>
          </div>
        )
      
      case 'performance':
        return (
          <div className="tab-content">
            <h4>⚡ 性能指標</h4>
            <div className="grid grid-2">
              {Object.entries(performanceData).map(([key, value]) => (
                <div key={key} className="performance-item" style={{
                  background: 'linear-gradient(135deg, #61dafb 0%, #21759b 100%)',
                  color: 'white',
                  padding: '20px',
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <div className="performance-value" style={{ fontSize: '24px', fontWeight: 'bold' }}>{value}</div>
                  <div className="performance-label" style={{ fontSize: '14px', opacity: 0.9 }}>
                    {key === 'buildTime' && '構建時間'}
                    {key === 'hmrTime' && '熱更新時間'}
                    {key === 'bundleSize' && '打包大小'}
                    {key === 'startupTime' && '啟動時間'}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ 
              marginTop: '20px', 
              padding: '15px', 
              background: '#e3f2fd', 
              borderRadius: '8px', 
              textAlign: 'center'
            }}>
              <p style={{ margin: 0, color: '#1976d2', fontStyle: 'italic' }}>
                * 基於 Vite 的極速構建和開發體驗
              </p>
            </div>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className={`about ${animationClass}`}>
      <div className="about-header">
        <h3>📋 關於 React 微前端應用</h3>
      </div>

      <div className="tab-navigation" style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '30px',
        background: 'white',
        borderRadius: '10px',
        padding: '5px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
      }}>
        <button
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => handleTabChange('overview')}
          style={{
            padding: '12px 24px',
            border: 'none',
            background: activeTab === 'overview' ? '#61dafb' : 'transparent',
            color: activeTab === 'overview' ? '#282c34' : '#666',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '500',
            transition: 'all 0.3s ease'
          }}
        >
          概述
        </button>
        <button
          className={`tab-btn ${activeTab === 'tech' ? 'active' : ''}`}
          onClick={() => handleTabChange('tech')}
          style={{
            padding: '12px 24px',
            border: 'none',
            background: activeTab === 'tech' ? '#61dafb' : 'transparent',
            color: activeTab === 'tech' ? '#282c34' : '#666',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '500',
            transition: 'all 0.3s ease'
          }}
        >
          技術棧
        </button>
        <button
          className={`tab-btn ${activeTab === 'performance' ? 'active' : ''}`}
          onClick={() => handleTabChange('performance')}
          style={{
            padding: '12px 24px',
            border: 'none',
            background: activeTab === 'performance' ? '#61dafb' : 'transparent',
            color: activeTab === 'performance' ? '#282c34' : '#666',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '500',
            transition: 'all 0.3s ease'
          }}
        >
          性能
        </button>
      </div>

      <div className="card">
        {renderTabContent()}
      </div>

      <div className="card">
        <h4 className="card-title">✨ 微前端架構優勢</h4>
        <div className="grid grid-2">
          {advantages.map((advantage, index) => (
            <div key={index} className="advantage-item" style={{
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '8px',
              transition: 'transform 0.3s ease'
            }}>
              <div className="advantage-title" style={{ fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>
                {advantage.title}
              </div>
              <div className="advantage-desc" style={{ color: '#666', fontSize: '14px', lineHeight: '1.5' }}>
                {advantage.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About
