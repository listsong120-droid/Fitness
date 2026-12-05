import React from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { spacing } from '@/constants/spacing';
import { AppText } from './AppText';
import { PressableScale } from './PressableScale';
import type { IconComponent } from './types';

interface SettingRowProps {
  icon?: IconComponent;
  title: string;
  subtitle?: string;
  value?: string;
  onPress?: () => void;
  showChevron?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
  tone?: 'default' | 'danger';
}

export function SettingRow({
  icon: Icon,
  title,
  subtitle,
  value,
  onPress,
  showChevron = false,
  switchValue,
  onSwitchChange,
  tone = 'default',
}: SettingRowProps) {
  const colors = useThemeColors();
  const isSwitch = typeof switchValue === 'boolean' && onSwitchChange;

  const content = (
    <View style={styles.row}>
      {Icon ? (
        <View
          style={[
            styles.iconWrap,
            {
              backgroundColor: tone === 'danger' ? colors.errorSoft : colors.surface,
            },
          ]}
        >
          <Icon color={tone === 'danger' ? colors.error : colors.textSecondary} size={17} strokeWidth={2.1} />
        </View>
      ) : null}
      <View style={styles.textWrap}>
        <AppText variant="bodyStrong" color={tone === 'danger' ? colors.error : colors.textPrimary}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="small" tone="secondary" style={styles.subtitle}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {isSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: colors.surfaceRaised, true: colors.accent }}
          thumbColor={colors.textPrimary}
          ios_backgroundColor={colors.surfaceRaised}
          accessibilityLabel={`${title} toggle`}
        />
      ) : (
        <View style={styles.trailing}>
          {value ? (
            <AppText variant="small" tone="secondary" numberOfLines={1}>
              {value}
            </AppText>
          ) : null}
          {showChevron ? <ChevronRight color={colors.textMuted} size={18} strokeWidth={2} /> : null}
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <PressableScale onPress={onPress} accessibilityLabel={title} style={styles.pressable}>
        {content}
      </PressableScale>
    );
  }

  return <View style={styles.pressable}>{content}</View>;
}

const styles = StyleSheet.create({
  pressable: {
    paddingVertical: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
  subtitle: {
    marginTop: 1,
  },
  trailing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    maxWidth: '45%',
  },
});
