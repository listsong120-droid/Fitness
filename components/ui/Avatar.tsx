import React from 'react';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { images, type ImageKey } from '@/constants/images';
import { useThemeColors } from '@/providers/AppProvider';

interface AvatarProps {
  source: ImageKey;
  size?: number;
  ring?: boolean;
}

export function Avatar({ source, size = 44, ring = false }: AvatarProps) {
  const colors = useThemeColors();
  return (
    <View
      style={[
        styles.wrapper,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: ring ? colors.accent : colors.border,
          borderWidth: ring ? 2 : 1,
        },
      ]}
    >
      <Image
        source={images[source]}
        style={{ width: size - 6, height: size - 6, borderRadius: (size - 6) / 2 }}
        contentFit="cover"
        transition={200}
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
