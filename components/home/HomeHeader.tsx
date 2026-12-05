import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Bell, CalendarDays } from 'lucide-react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { spacing } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { Avatar } from '@/components/ui/Avatar';
import { IconButton } from '@/components/ui/IconButton';
import { PressableScale } from '@/components/ui/PressableScale';
import type { ImageKey } from '@/constants/images';

interface HomeHeaderProps {
  greeting: string;
  name: string;
  dateLabel: string;
  avatar: ImageKey;
  onProfilePress: () => void;
  onNotificationsPress: () => void;
  hasNotification?: boolean;
}

export function HomeHeader({
  greeting,
  name,
  dateLabel,
  avatar,
  onProfilePress,
  onNotificationsPress,
  hasNotification = false,
}: HomeHeaderProps) {
  const colors = useThemeColors();
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={styles.dateRow}>
          <CalendarDays color={colors.textMuted} size={12} strokeWidth={2.2} />
          <AppText variant="label" tone="muted" style={styles.dateText}>
            {dateLabel}
          </AppText>
        </View>
        <AppText variant="h1" numberOfLines={1} style={styles.greeting}>
          {greeting}, {name}
        </AppText>
        <AppText variant="small" tone="secondary">
          Ready to get stronger?
        </AppText>
      </View>
      <View style={styles.actions}>
        <IconButton
          icon={Bell}
          onPress={onNotificationsPress}
          accessibilityLabel="Notifications"
          badge={hasNotification}
        />
        <PressableScale onPress={onProfilePress} accessibilityLabel="Open profile">
          <Avatar source={avatar} size={44} ring />
        </PressableScale>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  left: {
    flex: 1,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 2,
  },
  dateText: {
    fontSize: 10,
  },
  greeting: {
    fontSize: 24,
    marginBottom: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
