import { Component, type ErrorInfo, type ReactNode } from 'react';
import '../styles/ErrorBoundary.css';

interface Props {
    children?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
        errorInfo: null
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error, errorInfo: null };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ errorInfo });
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="error-boundary-container">
                    <h1 className="error-boundary-title">Something went wrong.</h1>
                    <div className="error-details-box">
                        <h3 className="error-subtitle">Error:</h3>
                        <pre className="error-pre">
                            {this.state.error && this.state.error.toString()}
                        </pre>
                        <h3 className="error-subtitle-trace">Stack Component Trace:</h3>
                        <pre className="error-stack">
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </pre>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
