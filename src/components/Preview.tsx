import React, { useEffect, useState, useRef } from 'react'
import { transform } from 'sucrase'
import './Preview.css'

interface PreviewProps {
  code: string
  onError: (error: string | null) => void
}

const Preview: React.FC<PreviewProps> = ({ code, onError }) => {
  const [Component, setComponent] = useState<React.ComponentType | null>(null)
  const [renderError, setRenderError] = useState<string | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    // Debounce code execution
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      try {
        setRenderError(null)
        onError(null)

        // Transform TypeScript/JSX to JavaScript
        const transformed = transform(code, {
          transforms: ['typescript', 'jsx', 'imports'],
          production: false,
        })

        // Create module scope with required dependencies
        const moduleScope: any = {
          React,
          require: (moduleName: string) => {
            // Map module imports to actual libraries
            if (moduleName === 'react') return React
            if (moduleName === 'react-native') {
              // Import react-native-web components
              return require('react-native-web')
            }
            throw new Error(`Module "${moduleName}" not found`)
          },
          exports: {},
          module: { exports: {} },
        }

        // Execute the transformed code
        const executeCode = new Function(
          ...Object.keys(moduleScope),
          transformed.code + '\n return module.exports.default || exports.default || module.exports || exports;'
        )

        const result = executeCode(...Object.values(moduleScope))

        if (result && typeof result === 'function') {
          setComponent(() => result)
        } else if (result && typeof result === 'object' && result.default) {
          setComponent(() => result.default)
        } else {
          throw new Error('No valid component exported. Make sure to export default a component.')
        }
      } catch (error: any) {
        console.error('Preview error:', error)
        const errorMessage = error.message || 'Unknown error occurred'
        setRenderError(errorMessage)
        onError(errorMessage)
        setComponent(null)
      }
    }, 500)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [code, onError])

  if (renderError) {
    return (
      <div className="preview-container">
        <div className="error-display">
          <div className="error-icon">⚠️</div>
          <div className="error-title">Render Error</div>
          <pre className="error-message">{renderError}</pre>
          <div className="error-hint">
            💡 Tip: Make sure you export default a React component
          </div>
        </div>
      </div>
    )
  }

  if (!Component) {
    return (
      <div className="preview-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Compiling...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="preview-container">
      <ErrorBoundary>
        <Component />
      </ErrorBoundary>
    </div>
  )
}

// Error Boundary to catch render errors
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Component error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-display">
          <div className="error-icon">💥</div>
          <div className="error-title">Component Error</div>
          <pre className="error-message">{this.state.error?.message}</pre>
        </div>
      )
    }

    return this.props.children
  }
}

export default Preview
