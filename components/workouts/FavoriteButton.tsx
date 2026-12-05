import React from 'react';
import { Heart } from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { IconButton } from '@/components/ui/IconButton';

interface FavoriteButtonProps {
  workoutId: string;
  size?: number;
  variant?: 'surface' | 'ghost';
}

export function FavoriteButton({ workoutId, size = 38, variant = 'surface' }: FavoriteButtonProps) {
  const { favorites, toggleFavorite } = useApp();
  const isFavorite = favorites.includes(workoutId);

  return (
    <IconButton
      icon={({ color, size: iconSize, strokeWidth }) => (
        <Heart
          color={isFavorite ? '#C6FF4D' : color}
          fill={isFavorite ? '#C6FF4D' : 'transparent'}
          size={iconSize}
          strokeWidth={strokeWidth}
        />
      )}
      onPress={() => toggleFavorite(workoutId)}
      accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      size={size}
      variant={variant}
    />
  );
}
