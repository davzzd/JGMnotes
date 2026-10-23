import { Component } from 'react';

// Catches a crash in the part of the page it wraps and shows `fallback` there instead,
// so one broken piece (for example the PDF reader on an old browser) never blanks the page.
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    console.error('Part of the page failed to load:', error);
  }

  render() {
    const { error } = this.state;
    const { fallback, children } = this.props;
    if (!error) return children;
    return typeof fallback === 'function' ? fallback(error) : fallback;
  }
}
