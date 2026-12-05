import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useThemeColors } from '@/providers/AppProvider';

export function Divider({ inset = 0 }: { inset?: number }) {
  const colors = useThemeColors();
  return (
    <View
      style={[
        styles.line,
        { backgroundColor: colors.border, marginLeft: inset, marginRight: inset },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  line: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
  },
});
