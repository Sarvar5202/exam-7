// =====================================================
// ERROR BOUNDARY — перехватывает JS ошибки в дереве
// и показывает понятный UI вместо белого экрана
// =====================================================
import { Component, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  message: string
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message }
  }

  componentDidCatch(error: Error) {
    console.error('[ErrorBoundary]', error)
  }

  handleReset = () => {
    // Очищаем повреждённые данные localStorage и сбрасываем ошибку
    try {
      localStorage.removeItem('foodzy-cart')
      localStorage.removeItem('foodzy-ui')
    } catch (_) { /* ignore */ }
    this.setState({ hasError: false, message: '' })
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', padding: '2rem', background: '#fff5f5',
      }}>
        <div style={{
          maxWidth: '480px', width: '100%', textAlign: 'center',
          padding: '2.5rem', background: '#fff',
          borderRadius: '12px', boxShadow: '0 4px 24px rgba(0,0,0,0.1)',
          border: '1px solid #fddcda',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem',
            color: '#1a1a1a' }}>
            Что-то пошло не так
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#7a7a7a',
            marginBottom: '1.5rem', lineHeight: 1.6 }}>
            {this.state.message || 'Произошла неожиданная ошибка'}
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={this.handleReset}
              style={{
                padding: '0.6rem 1.5rem', background: '#f13a2f', color: '#fff',
                border: 'none', borderRadius: '4px', cursor: 'pointer',
                fontWeight: 600, fontSize: '0.875rem', transition: 'background 0.2s',
              }}
            >
              Сбросить и попробовать снова
            </button>
            <Link
              to="/"
              onClick={this.handleReset}
              style={{
                padding: '0.6rem 1.5rem', border: '1.5px solid #f13a2f',
                color: '#f13a2f', borderRadius: '4px', textDecoration: 'none',
                fontWeight: 600, fontSize: '0.875rem', transition: 'all 0.2s',
              }}
            >
              На главную
            </Link>
          </div>
        </div>
      </div>
    )
  }
}
