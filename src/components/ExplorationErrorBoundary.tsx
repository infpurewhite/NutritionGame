import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Compass } from 'lucide-react';
import { logTelemetryEvent } from '../utils/telemetry';

export interface ExplorationErrorBoundaryProps {
  children: ReactNode;
  onResetNavigation?: () => void;
}

export interface ExplorationErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ExplorationErrorBoundary extends Component<
  ExplorationErrorBoundaryProps,
  ExplorationErrorBoundaryState
> {
  public override state: ExplorationErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): ExplorationErrorBoundaryState {
    return { hasError: true, error };
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log map_render_crash telemetry event with critical metadata
    logTelemetryEvent('map_render_crash', {
      errorMessage: error.message,
      errorStack: error.stack,
      componentStack: errorInfo.componentStack,
    });
  }

  handleResetState = () => {
    this.setState({ hasError: false, error: null });

    if (this.props.onResetNavigation) {
      this.props.onResetNavigation();
    }
  };

  override render() {
    if (this.state.hasError) {
      return (
        <div
          data-testid="exploration-error-boundary-fallback"
          className="w-full min-h-[420px] p-6 rounded-3xl bg-[#0c0806] border-2 border-rose-500/70 text-stone-100 flex flex-col items-center justify-center text-center shadow-2xl space-y-4 my-4"
        >
          <div className="w-16 h-16 rounded-2xl bg-rose-950/80 border border-rose-500/50 flex items-center justify-center text-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.3)]">
            <AlertTriangle className="w-8 h-8 text-rose-400" />
          </div>

          <div className="space-y-1 max-w-md">
            <h3 className="text-lg sm:text-xl font-black text-rose-300 font-mono tracking-wide">
              Error en la Cartografía Andina - Reiniciar Nivel
            </h3>
            <p className="text-xs text-stone-300 leading-relaxed font-sans">
              Se detectó una discrepancia en la proyección del mapa o en las definiciones de los pisos ecológicos. Tu progreso y datos ancestrales están a salvo.
            </p>
          </div>

          {this.state.error?.message && (
            <pre className="text-[11px] font-mono text-rose-300/80 bg-stone-950/90 border border-rose-950 px-3.5 py-2 rounded-xl max-w-md overflow-x-auto text-left">
              {this.state.error.message}
            </pre>
          )}

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              onClick={this.handleResetState}
              className="py-2.5 px-5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-mono font-bold text-xs flex items-center gap-2 shadow-lg transition active:scale-95 cursor-pointer border border-rose-400/40"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reiniciar Nivel</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
