import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode; fallback?: ReactNode };
type State = { hasError: boolean };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("ui_error_boundary", error, info.componentStack);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex min-h-screen items-center justify-center p-8 text-center">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">
                Something went wrong
              </h1>
              <p className="mt-2 text-sm text-muted">
                Please refresh the page. If the issue persists, contact Jatin.
              </p>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
