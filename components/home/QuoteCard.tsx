import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Quote, RotateCcw } from 'lucide-react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { spacing } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import type { Quote as QuoteModel } from '@/data/quotes';

interface QuoteCardProps {
  quote: QuoteModel;
  onShuffle: () => void;
}

export function QuoteCard({ quote, onShuffle }: QuoteCardProps) {
  const colors = useThemeColors();
  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[styles.accentBar, { backgroundColor: colors.accent }]} />
      <View style={styles.body}>
        <Quote color={colors.accent} size={18} strokeWidth={2.2} />
        <AppText variant="bodyStrong" style={styles.text}>
          {quote.text}
        </AppText>
        <View style={styles.footer}>
          <AppText variant="label" tone="muted">
            {quote.author}
          </AppText>
          <IconButton
            icon={RotateCcw}
            onPress={onShuffle}
            accessibilityLabel="Show another quote"
            size={30}
            variant="ghost"
            iconColor={colors.textSecondary}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  accentBar: {
    width: 3,
  },
  body: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  text: {
    fontSize: 15,
    lineHeight: 23,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
    marginBottom: -6,
  },
});
