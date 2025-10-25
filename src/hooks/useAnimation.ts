import { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { Easing } from 'react-native';

export const useAnimation = () => {
  const animationValue = useSharedValue(0);

  const springConfig = {
    stiffness: 240,
    damping: 18,
    mass: 1,
  };

  const timingConfig = {
    duration: 260,
    easing: Easing.out(Easing.cubic),
  };

  const animateSpring = (toValue: number) => {
    animationValue.value = withSpring(toValue, springConfig);
  };

  const animateTiming = (toValue: number, duration?: number) => {
    animationValue.value = withTiming(toValue, {
      ...timingConfig,
      ...(duration && { duration }),
    });
  };

  return {
    animationValue,
    animateSpring,
    animateTiming,
  };
};

export const usePressAnimation = () => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const onPressIn = () => {
    scale.value = withSpring(0.96, { stiffness: 400, damping: 20 });
  };

  const onPressOut = () => {
    scale.value = withSpring(1, { stiffness: 400, damping: 20 });
  };

  return {
    animatedStyle,
    onPressIn,
    onPressOut,
  };
};
