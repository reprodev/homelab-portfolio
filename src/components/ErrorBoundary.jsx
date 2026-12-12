import React from 'react';

/*
  ErrorBoundary — catches render/WebGL/lazy-chunk errors so a single failed
  <Canvas> or network-interrupted route chunk degrades gracefully instead of
  blanking the whole React tree.
*/
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
    this.reset = this.reset.bind(this);
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  reset() {
    this.setState({ hasError: false });
  }

  render() {
    if (this.state.hasError) {
      const { fallback } = this.props;
      if (typeof fallback === 'function') return fallback(this.reset);
      return fallback ?? null;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
