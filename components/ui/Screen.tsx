import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { useThemeColors } from '@/providers/AppProvider';
import { layout, spacing } from '@/constants/spacing';

interface ScreenProps {
  children: React.ReactNode;
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
}

/** Base screen container that owns the themed background and safe area. */
export function Screen({ children, edges = ['top', 'left', 'right'], style }: ScreenProps) {
  const colors = useThemeColors();
  return (
    <SafeAreaView
      edges={edges}
      style={[styles.flex, { backgroundColor: colors.background }, style]}
    >
      {children}
    </SafeAreaView>
  );
}

interface ScrollScreenProps extends ScreenProps {
  contentContainerStyle?: StyleProp<ViewStyle>;
  footer?: React.ReactNode;
  keyboardAware?: boolean;
  bottomInset?: boolean;
  refreshControl?: React.ReactElement;
}

/** Scrollable screen with keyboard handling and an optional pinned footer. */
export function ScrollScreen({
  children,
  edges = ['top', 'left', 'right'],
  style,
  contentContainerStyle,
  footer,
  keyboardAware = false,
  bottomInset = true,
  refreshControl,
}: ScrollScreenProps) {
  const colors = useThemeColors();

  const body = (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: (footer ? 0 : spacing.xxl) + (bottomInset ? spacing.xxxl : 0) },
        contentContainerStyle,
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      refreshControl={refreshControl}
    >
      {children}
    </ScrollView>
  );

  return (
    <SafeAreaView
      edges={edges}
      style={[styles.flex, { backgroundColor: colors.background }, style]}
    >
      {keyboardAware ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {body}
        </KeyboardAvoidingView>
      ) : (
        body
      )}
      {footer ? (
        <View
          style={[
            styles.footer,
            { backgroundColor: colors.background, borderTopColor: colors.border },
          ]}
        >
          {footer}
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.sm,
  },
  footer: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
