import React from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { usePremiumTheme } from '../hooks/usePremiumTheme';
import { LucideIcon } from 'lucide-react-native';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface PremiumButtonProps {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: LucideIcon;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function PremiumButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon: Icon,
  style,
  textStyle,
}: PremiumButtonProps) {
  const { colors, spacing, borderRadius, fonts } = usePremiumTheme();
  
  // Animation value for scale on tap
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    if (!disabled && !loading) {
      scale.value = withSpring(0.96, { damping: 10, stiffness: 200 });
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  // Get theme values based on variant
  const getVariantStyles = () => {
    let backgroundColor: string = colors.primary;
    let borderColor: string = 'transparent';
    let textColor: string = '#FFFFFF';

    switch (variant) {
      case 'secondary':
        backgroundColor = colors.card;
        borderColor = colors.border;
        textColor = colors.text;
        break;
      case 'outline':
        backgroundColor = 'transparent';
        borderColor = colors.primary;
        textColor = colors.primary;
        break;
      case 'danger':
        backgroundColor = '#EF4444'; // Rose Red
        textColor = '#FFFFFF';
        break;
      case 'ghost':
        backgroundColor = 'transparent';
        textColor = colors.textSecondary;
        break;
      default:
        break;
    }

    if (disabled) {
      backgroundColor = variant === 'outline' || variant === 'ghost' ? 'transparent' : colors.border;
      borderColor = variant === 'outline' ? colors.border : 'transparent';
      textColor = colors.textMuted;
    }

    return { backgroundColor, borderColor, textColor };
  };

  const { backgroundColor, borderColor, textColor } = getVariantStyles();

  // Get sizes
  const getSizeStyles = () => {
    let paddingVertical: number = spacing.sm;
    let paddingHorizontal: number = spacing.md;
    let fontSize: number = 14;

    switch (size) {
      case 'sm':
        paddingVertical = spacing.xs + 2;
        paddingHorizontal = spacing.sm;
        fontSize = 12;
        break;
      case 'lg':
        paddingVertical = spacing.md;
        paddingHorizontal = spacing.xl;
        fontSize = 16;
        break;
      default:
        break;
    }

    return { paddingVertical, paddingHorizontal, fontSize };
  };

  const { paddingVertical, paddingHorizontal, fontSize } = getSizeStyles();

  return (
    <AnimatedPressable
      onPress={!disabled && !loading ? onPress : undefined}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.button,
        {
          backgroundColor,
          borderColor,
          borderWidth: variant === 'outline' || variant === 'secondary' ? 1.5 : 0,
          borderRadius: borderRadius.md,
          paddingVertical,
          paddingHorizontal,
        },
        animatedStyle,
        style,
      ]}
      accessibilityRole="button"
      accessibilityState={{ disabled, checked: loading }}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <>
          {Icon && (
            <Icon
              size={fontSize + 2}
              color={textColor}
              style={styles.icon}
            />
          )}
          <Text
            style={[
              styles.text,
              {
                color: textColor,
                fontSize,
                fontFamily: fonts.sans,
                fontWeight: '600' as const,
              },
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  icon: {
    marginRight: 8,
  },
  text: {
    textAlign: 'center',
  },
});
