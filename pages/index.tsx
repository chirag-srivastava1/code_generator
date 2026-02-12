import React, { useState } from 'react';
import Head from 'next/head';
import styles from '@/styles/Home.module.css';

interface HistoryItem {
  id: string;
  prompt: string;
  code: string;
  timestamp: Date;
}

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeTab, setActiveTab] = useState<'generate' | 'history'>('generate');

  const templates = [
    {
      title: '🎴 User Profile Card',
      prompt: 'Create a modern user profile card with avatar image, name, bio, location, and follow/message buttons. Use Card and Button components.'
    },
    {
      title: '📊 Analytics Dashboard',
      prompt: 'Build a comprehensive analytics dashboard with 4 statistics cards showing Total Revenue ($45,231), Active Users (2,300), Orders (1,234), and Growth Rate (+12.5%). Include a line chart showing monthly trends. Use Card and Chart components.'
    },
    {
      title: '🔐 Login Form',
      prompt: 'Design a clean login form with email and password inputs, remember me checkbox, forgot password link, and a login button. Use Input and Button components with proper validation states.'
    },
    {
      title: '💰 Pricing Table',
      prompt: 'Create a pricing comparison table with 3 tiers: Starter ($9/mo - 10GB storage, basic support), Professional ($29/mo - 100GB storage, priority support, analytics), Enterprise (custom pricing - unlimited storage, dedicated support, custom integrations). Include feature lists and action buttons for each tier.'
    },
    {
      title: '✅ Todo List',
      prompt: 'Make an interactive todo list with add new task input, task items with checkboxes, delete buttons, and filter tabs (All, Active, Completed). Include task counter. Use Input, Button, and Card components.'
    },
    {
      title: '📋 Data Table',
      prompt: 'Create a sortable data table displaying user information with columns: Name, Email, Role, Status, and Actions. Include 5 sample rows with edit/delete action buttons. Use Table and Button components.'
    },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt or select a template');
      return;
    }

    if (!apiKey.trim()) {
      setError('Please enter your Groq API key');
      return;
    }

    setIsLoading(true);
    setError('');
    setGeneratedCode('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt, apiKey }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate UI');
      }

      setGeneratedCode(data.code);
      
      // Add to history
      const newHistoryItem: HistoryItem = {
        id: Date.now().toString(),
        prompt,
        code: data.code,
        timestamp: new Date(),
      };
      setHistory([newHistoryItem, ...history.slice(0, 9)]); // Keep last 10

    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    const btn = document.getElementById('copy-btn');
    if (btn) {
      btn.textContent = '✅ Copied!';
      setTimeout(() => {
        btn.textContent = '📋 Copy Code';
      }, 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([generatedCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'GeneratedComponent.tsx';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const loadHistoryItem = (item: HistoryItem) => {
    setPrompt(item.prompt);
    setGeneratedCode(item.code);
    setActiveTab('generate');
  };

  return (
    <>
      <Head>
        <title>Ryze AI UI Generator Pro - FREE AI Component Generator</title>
        <meta name="description" content="Generate React UI components with Groq AI" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className={styles.main}>
        <div className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>⚡</span>
              <div>
                <h2 className={styles.logoText}>code generator</h2>
                <p className={styles.logoSubtext}>UI Generator</p>
              </div>
            </div>
          </div>

          <nav className={styles.nav}>
            <button 
              className={`${styles.navItem} ${activeTab === 'generate' ? styles.navItemActive : ''}`}
              onClick={() => setActiveTab('generate')}
            >
              <span>✨</span> Generate
            </button>
            <button 
              className={`${styles.navItem} ${activeTab === 'history' ? styles.navItemActive : ''}`}
              onClick={() => setActiveTab('history')}
            >
              <span>📚</span> History ({history.length})
            </button>
          </nav>

          <div className={styles.sidebarFooter}>
            <div className={styles.badge}>
              <span>🎉</span> <strong>100% FREE</strong> with Groq API
            </div>
            <p className={styles.footerText}>
              Get your free API key at:<br/>
              <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer">
                console.groq.com
              </a>
            </p>
          </div>
        </div>

        <div className={styles.content}>
          {activeTab === 'generate' && (
            <>
              <header className={styles.header}>
                <h1 className={styles.title}>
                  Transform Ideas into React Components
                </h1>
                <p className={styles.subtitle}>
                  Powered by Groq AI 
                </p>
              </header>

              <div className={styles.container}>
                <div className={styles.leftPanel}>
                  <div className={styles.section}>
                    <label className={styles.label}>
                      <span className={styles.labelIcon}>🔑</span>
                      Groq API Key (Free)
                    </label>
                    <input
                      type="password"
                      className={styles.input}
                      placeholder="gsk_..."
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                    />
                    <p className={styles.hint}>
                      Don't have a key? Get one free at{' '}
                      <a 
                        href="https://console.groq.com/keys" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        console.groq.com/keys
                      </a>
                    </p>
                  </div>

                  <div className={styles.section}>
                    <label className={styles.label}>
                      <span className={styles.labelIcon}>💭</span>
                      Describe Your Component
                    </label>
                    <textarea
                      className={styles.textarea}
                      placeholder="E.g., Create a modern dashboard with revenue card, user stats, and a line chart..."
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      rows={6}
                    />
                  </div>

                  <div className={styles.section}>
                    <label className={styles.label}>
                      <span className={styles.labelIcon}>📝</span>
                      Quick Templates
                    </label>
                    <div className={styles.templates}>
                      {templates.map((template, index) => (
                        <button
                          key={index}
                          className={styles.templateCard}
                          onClick={() => setPrompt(template.prompt)}
                        >
                          <div className={styles.templateTitle}>{template.title}</div>
                          <div className={styles.templateDesc}>
                            {template.prompt.substring(0, 60)}...
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    className={styles.generateButton}
                    onClick={handleGenerate}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className={styles.spinner}></span>
                        Generating...
                      </>
                    ) : (
                      <>
                        <span>⚡</span> Generate Component
                      </>
                    )}
                  </button>

                  {error && (
                    <div className={styles.error}>
                      <span>⚠️</span> {error}
                    </div>
                  )}
                </div>

                <div className={styles.rightPanel}>
                  {generatedCode ? (
                    <div className={styles.codeContainer}>
                      <div className={styles.codeHeader}>
                        <div className={styles.codeTitle}>
                          <span className={styles.codeTitleIcon}>📄</span>
                          GeneratedComponent.tsx
                        </div>
                        <div className={styles.codeActions}>
                          <button 
                            id="copy-btn"
                            className={styles.codeButton}
                            onClick={handleCopyCode}
                          >
                            📋 Copy Code
                          </button>
                          <button 
                            className={styles.codeButton}
                            onClick={handleDownload}
                          >
                            💾 Download
                          </button>
                        </div>
                      </div>
                      <pre className={styles.codeBlock}>
                        <code>{generatedCode}</code>
                      </pre>
                    </div>
                  ) : (
                    <div className={styles.emptyState}>
                      <div className={styles.emptyIcon}>🎨</div>
                      <h3 className={styles.emptyTitle}>Ready to Create</h3>
                      <p className={styles.emptyText}>
                        Enter a description or choose a template to generate your React component
                      </p>
                      <div className={styles.features}>
                        <div className={styles.feature}>
                          <span>⚡</span>
                          <div>
                            <strong>Lightning Fast</strong>
                            <p>Groq's LPU technology</p>
                          </div>
                        </div>
                        <div className={styles.feature}>
                          <span>🆓</span>
                          <div>
                            <strong>Completely Free</strong>
                            <p>No credit card required</p>
                          </div>
                        </div>
                        <div className={styles.feature}>
                          <span>🎯</span>
                          <div>
                            <strong>Production Ready</strong>
                            <p>TypeScript + Modern React</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === 'history' && (
            <div className={styles.historyContainer}>
              <header className={styles.header}>
                <h1 className={styles.title}>Generation History</h1>
                <p className={styles.subtitle}>Your last {history.length} generated components</p>
              </header>

              {history.length === 0 ? (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon}>📚</div>
                  <h3 className={styles.emptyTitle}>No History Yet</h3>
                  <p className={styles.emptyText}>
                    Start generating components and they'll appear here
                  </p>
                </div>
              ) : (
                <div className={styles.historyGrid}>
                  {history.map((item) => (
                    <div 
                      key={item.id}
                      className={styles.historyCard}
                      onClick={() => loadHistoryItem(item)}
                    >
                      <div className={styles.historyCardHeader}>
                        <span className={styles.historyCardIcon}>📄</span>
                        <span className={styles.historyCardDate}>
                          {new Date(item.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <div className={styles.historyCardPrompt}>
                        {item.prompt.substring(0, 100)}
                        {item.prompt.length > 100 && '...'}
                      </div>
                      <div className={styles.historyCardFooter}>
                        <span>Click to load</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
