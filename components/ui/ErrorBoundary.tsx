import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { ThemeColors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { ErrorState } from './ErrorState';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  colors: ThemeColors;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/** Catches render errors so a single broken screen cannot blank the app. */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.warn('[Pulse] Render error', error.message);
  }

  private handleRetry = () => {
    this.setState({ error: null });
    this.props.onReset?.();
  };

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <View style={[styles.container, { backgroundColor: this.props.colors.background }]}>
        <ErrorState
          title="Something went wrong"
          description="Pulse hit an unexpected error while drawing this screen. Your saved training data is safe on this device."
          onRetry={this.handleRetry}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
});
