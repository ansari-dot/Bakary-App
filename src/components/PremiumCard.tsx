import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ViewStyle,
  View,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { usePremiumTheme } from '../hooks/usePremiumTheme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface PremiumCardProps {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
}

export function PremiumCard({
  title,
  subtitle,
  children,
  onPress,
  style,
  contentStyle,
}: PremiumCardProps) {
  const { colors, spacing, borderRadius, shadows, fonts } = usePremiumTheme();
  
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    if (onPress) {
      scale.value = withSpring(0.98, { damping: 10, stiffness: 200 });
    }
  };

  const handlePressOut = () => {
    if (onPress) {
      scale.value = withSpring(1, { damping: 10, stiffness: 200 });
    }
  };

  const CardWrapper = onPress ? AnimatedPressable : View;

  return (
    <CardWrapper
      onPress={onPress}
      onPressIn={onPress ? handlePressIn : undefined}
      onPressOut={onPress ? handlePressOut : undefined}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderRadius: borderRadius.md,
          padding: spacing.md,
        },
        shadows.sm,
        onPress ? animatedStyle : null,
        style,
      ]}
    >
      {(title || subtitle) && (
        <View style={styles.header}>
          {title && (
            <Text
              style={[
                styles.title,
                {
                  color: colors.text,
                  fontFamily: fonts.sans,
                  fontSize: 18,
                  fontWeight: '700' as const,
                },
              ]}
            >
              {title}
            </Text>
          )}
          {subtitle && (
            <Text
              style={[
                styles.subtitle,
                {
                  color: colors.textSecondary,
                  fontFamily: fonts.sans,
                  fontSize: 13,
                  marginTop: spacing.xs / 2,
                },
              ]}
            >
              {subtitle}
            </Text>
          )}
        </View>
      )}
      <View style={contentStyle}>{children}</View>
    </CardWrapper>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    overflow: 'hidden',
  },
  header: {
    marginBottom: 12,
  },
  title: {
    letterSpacing: -0.2,
  },
  subtitle: {
    letterSpacing: 0.1,
  },
});
