import React from 'react'
import ButtonDemo from '@pages/ButtonDemo'
import './App.css'

const App: React.FC = () => {
  return (
    <div className="App">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">
            <span className="gradient-text">🎨 💕React TypeScript Button Library</span>
            <h2 className='app-title2'>
            <span className="gradient-text2">🎨opopopop</span>
            </h2> 
          </h1>
          <p className="app-subtitle">
            A comprehensive collection of customizable, accessible, and beautifully designed button components
          </p>
          <p>
            dd
          </p>
          <p>
            dd
          </p>
          <div className="badges">
            <span className="badge">React 18</span>
            <span className="badge">TypeScript</span>
            <span className="badge">Webpack 5</span>
            <span className="badge">Tailwind CSS</span>
            <span className="badge_yyh">喻宇杭</span>
          </div>
        </div>
      </header>
      <main className="app-main">
        <div className="container">
          <ButtonDemo />
        </div>
      </main>
      <footer className="app-footer">
        <div className="container">
          <p>Built with ❤️ using React, TypeScript, and Webpack</p>
          <p className="footer-links">
            <a href="#" className="footer-link">GitHub</a>
            <span className="separator">•</span>
            <a href="#" className="footer-link">Documentation</a>
            <span className="separator">•</span>
            <a href="#" className="footer-link">Examples</a>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

/*

JSX 结构解析

整体布局
<div className="App">
  <header>...</header>
  <main>...</main>
  <footer>...</footer>
</div>
这是典型的网页三部分布局结构。

1.Header 部分
    功能分析：
    container: 内容居中容器
    app-title: 主标题，带有渐变文字效果
    app-subtitle: 副标题，描述项目
    badges: 技术栈标签，展示使用的技术

2.Main 部分
    app-main: 主要内容区域
    <ButtonDemo />: 渲染按钮演示组件，这是应用的核心内容

3.Footer 部分
    版权/构建信息: 显示使用的技术栈
    底部链接: 导航链接（GitHub、文档、示例）
*/