/* eslint-disable max-lines-per-function */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { toast } from 'react-toastify';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      error: null,
      hasLocalError: false,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasLocalError: true,
      error,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    const { hasError } = this.props;

    if ((prevProps.hasError !== hasError) && !hasError) {
      this.resetError();
    }
  }

  componentDidCatch(error) {
    const { setErrorState } = this.props;
    // eslint-disable-next-line no-console
    console.error(error);
    toast.error('An error occurred', {
      toastId: 'error-boundary',
    });
    this.setState({ error });
    setErrorState(true);
  }

  resetError = () => {
    this.setState({
      hasLocalError: false,
    });
  }

  render() {
    const {
      children, undo, content, undoProgress, activeUndo, doRestartPDFEdit, color,
    } = this.props;
    const { hasLocalError } = this.state;

    if (hasLocalError) {
      return (
        <p style={{ color: color || null }}>
          {content || 'An error has occurred.'}
          {(undo && activeUndo) ? (
            <button
              type="button"
              onClick={() => {
                undoProgress();
              }}
              style={{
                padding: '0',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                textDecoration: 'underline',
                marginLeft: '1rem',
                color: 'color',
              }}
            >
              Undo last action
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                doRestartPDFEdit();
              }}
              style={{
                padding: '0',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                textDecoration: 'underline',
                marginLeft: '1rem',
                color: 'color',
              }}
            >
              Reset PDF Builder
            </button>
          )}
        </p>
      );
    }

    return children;
  }
}

ErrorBoundary.defaultProps = {
  undo: false,
  content: '',
  color: '',
};

ErrorBoundary.propTypes = {
  children: PropTypes.oneOfType([PropTypes.object, PropTypes.array]).isRequired,
  undo: PropTypes.bool,
  activeUndo: PropTypes.bool.isRequired,
  hasError: PropTypes.bool.isRequired,
  content: PropTypes.string,
  undoProgress: PropTypes.func.isRequired,
  doRestartPDFEdit: PropTypes.func.isRequired,
  setErrorState: PropTypes.func.isRequired,
  color: PropTypes.string,
};

export default ErrorBoundary;
