"use client";

import React, { Component, type ErrorInfo, type ReactNode } from "react";
import {
  AuthenticationError,
  NetworkError,
  TimeoutError,
} from "@/types/api-errors";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, _errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  renderErrorMessage() {
    const { error } = this.state;

    if (!error) return null;

    if (error instanceof AuthenticationError) {
      return (
        <div role="alert" aria-live="assertive">
          <h2 tabIndex={-1}>Authentication Error</h2>
          <p>
            API key issue with {error.service}: {error.message}
          </p>
          <button type="button" onClick={this.handleRetry}>
            Try Again
          </button>
        </div>
      );
    }

    if (error instanceof NetworkError) {
      return (
        <div role="alert" aria-live="assertive">
          <h2 tabIndex={-1}>Connection Error</h2>
          <p>
            Network issue occurred. Please check your internet connection and
            try again.
          </p>
          <button type="button" onClick={this.handleRetry}>
            Try Again
          </button>
        </div>
      );
    }

    if (error instanceof TimeoutError) {
      return (
        <div role="alert" aria-live="assertive">
          <h2 tabIndex={-1}>Request Timeout</h2>
          <p>
            The request took too long to complete. Please try again in a moment.
          </p>
          <button type="button" onClick={this.handleRetry}>
            Try Again
          </button>
        </div>
      );
    }

    // Generic error
    return (
      <div role="alert" aria-live="assertive">
        <h2 tabIndex={-1}>Something went wrong</h2>
        <p>An unexpected error occurred. Please try again.</p>
        <button type="button" onClick={this.handleRetry}>
          Try Again
        </button>
      </div>
    );
  }

  render() {
    if (this.state.hasError) {
      return this.renderErrorMessage();
    }

    return this.props.children;
  }
}
