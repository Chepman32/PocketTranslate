import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useTheme } from '@hooks/useTheme';
import { spacing, borderRadius } from '@theme/spacing';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  elevated?: boolean;
  animated?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  onPress,
  style,
  elevated = false,
  animated = true,
}) => {
  const { colors } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const tapGesture = Gesture.Tap()
    .onBegin(() => {
      if (animated && onPress) {
        scale.value = withSpring(0.98, { stiffness: 400, damping: 20 });
      }
    })
    .onEnd(() => {
      if (onPress) {
        scale.value = withSpring(1, { stiffness: 400, damping: 20 });
        onPress();
      }
    })
    .onFinalize(() => {
      scale.value = withSpring(1, { stiffness: 400, damping: 20 });
    });

  const content = (
    <View
      style={[
        styles.card,
        {
          backgroundColor: elevated ? colors.cardElevated : colors.card,
          shadowColor: colors.shadow,
        },
        elevated && styles.elevated,
        style,
      ]}>
      {children}
    </View>
  );

  if (onPress && animated) {
    return (
      <GestureDetector gesture={tapGesture}>
        <Animated.View style={animatedStyle}>{content}</Animated.View>
      </GestureDetector>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginVertical: spacing.xs,
  },
  elevated: {
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
});
