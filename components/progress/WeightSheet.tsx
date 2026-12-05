import React, { useEffect, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { Scale } from 'lucide-react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';

interface WeightSheetProps {
  visible: boolean;
  onClose: () => void;
  unit: 'kg' | 'lb';
  initialValue: number | null;
  onSave: (value: number) => void;
}

export function WeightSheet({ visible, onClose, unit, initialValue, onSave }: WeightSheetProps) {
  const colors = useThemeColors();
  const [text, setText] = useState('');

  useEffect(() => {
    if (visible) {
      setText(initialValue ? String(Math.round(initialValue * 10) / 10) : '');
    }
  }, [initialValue, visible]);

  const parsed = Number.parseFloat(text.replace(',', '.'));
  const min = unit === 'kg' ? 30 : 66;
  const max = unit === 'kg' ? 300 : 660;
  const valid = Number.isFinite(parsed) && parsed >= min && parsed <= max;

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Log body weight"
      subtitle="Stored on this device so you can follow the trend"
    >
      <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Scale color={colors.textMuted} size={20} strokeWidth={2.2} />
        <TextInput
          value={text}
          onChangeText={setText}
          keyboardType="decimal-pad"
          placeholder={`e.g. ${unit === 'kg' ? '78.4' : '172.6'}`}
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { color: colors.textPrimary }]}
          accessibilityLabel={`Body weight in ${unit}`}
          selectionColor={colors.accent}
        />
        <AppText variant="bodyStrong" tone="secondary">
          {unit}
        </AppText>
      </View>

      <AppText
        variant="small"
        tone={text.length > 0 && !valid ? 'error' : 'muted'}
        style={styles.helper}
      >
        {text.length > 0 && !valid
          ? `Enter a weight between ${min} and ${max} ${unit}.`
          : 'One entry per day. Logging again today replaces the earlier value.'}
      </AppText>

      <Button
        label="Save weight"
        size="lg"
        fullWidth
        disabled={!valid}
        onPress={() => {
          onSave(parsed);
          onClose();
        }}
        style={styles.save}
      />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    height: 58,
  },
  input: {
    flex: 1,
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    paddingVertical: 0,
  },
  helper: {
    marginTop: spacing.sm,
    minHeight: 18,
  },
  save: {
    marginTop: spacing.md,
  },
});
