import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '3rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💥</div>
          <h2 style={{ marginBottom: '0.5rem' }}>Что-то пошло не так</h2>
          <p style={{ color: 'var(--color-text-muted)' }}>{this.state.error?.message}</p>
        </div>
      )
    }
    return this.props.children
  }
}
