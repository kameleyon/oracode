import React, { useState } from 'react'
import CodeEditor from './components/CodeEditor'
import Preview from './components/Preview'
import { defaultCode } from './defaultCode'
import './App.css'

function App() {
  const [code, setCode] = useState(defaultCode)
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <div className="logo-icon">⚡</div>
          <h1>oracode<span>.preview</span></h1>
        </div>
        <div className="tagline">Live React Native Code Previewer</div>
      </header>

      <div className="container">
        <div className="editor-panel">
          <div className="panel-header">
            <span className="panel-title">Code Editor</span>
            <button
              className="reset-btn"
              onClick={() => setCode(defaultCode)}
              title="Reset to default code"
            >
              Reset
            </button>
          </div>
          <CodeEditor
            value={code}
            onChange={setCode}
          />
        </div>

        <div className="divider" />

        <div className="preview-panel">
          <div className="panel-header">
            <span className="panel-title">Live Preview</span>
            {error && (
              <span className="error-indicator" title={error}>
                ⚠ Error
              </span>
            )}
          </div>
          <Preview
            code={code}
            onError={setError}
          />
        </div>
      </div>
    </div>
  )
}

export default App
