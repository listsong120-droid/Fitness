import React, { useEffect, useState } from 'react';
import { Image } from 'expo-image';
import type { StyleProp, ImageStyle } from 'react-native';
import { defaultImage, images, type ImageKey } from '@/constants/images';

interface SmartImageProps {
  source: ImageKey;
  style?: StyleProp<ImageStyle>;
  contentFit?: 'cover' | 'contain' | 'fill';
  transition?: number;
}

/** Local artwork with a graceful fallback if an asset ever fails to load. */
export function SmartImage({ source, style, contentFit = 'cover', transition = 250 }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [source]);

  return (
    <Image
      source={images[failed ? defaultImage : source]}
      style={style}
      contentFit={contentFit}
      transition={transition}
      cachePolicy="memory-disk"
      onError={() => setFailed(true)}
      accessibilityIgnoresInvertColors
    />
  );
}
