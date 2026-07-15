import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  SharedValue,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface WelcomeScreenProps {
  onNavigate: (screen: 'login' | 'signup') => void;
}

export default function WelcomeScreen({ onNavigate }: WelcomeScreenProps) {
  // Animation values
  const loginScale = useSharedValue(1);
  const signupScale = useSharedValue(1);

  // Animation styles
  const loginAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: loginScale.value }],
  }));

  const signupAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: signupScale.value }],
  }));

  const handlePressIn = (scaleVal: SharedValue<number>) => {
    scaleVal.value = withSpring(0.96, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = (scaleVal: SharedValue<number>) => {
    scaleVal.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  return (
    <SafeAreaView style={styles.welcomeContainer}>
      <LinearGradient
        colors={['#7b72e9', '#5b4fcf', '#6c63d8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={styles.welcomeGradient}
      >

        {/* Absolute Background Circles */}
        <View style={styles.circle1} />
        <View style={styles.circle2} />

        {/* Welcome Screen Content */}
        <View style={styles.welcomeContent}>
          <View style={styles.welcomeLogoBox}>
            <Image
              source="https://app.banani.co/image-fallback.png"
              style={styles.welcomeLogoImage}
              contentFit="cover"
            />
          </View>
          <Text style={styles.welcomeTitle}>BakeCraft</Text>
          <Text style={styles.welcomeSubtitle}>
            Artisan bakery at your fingertips. Order, customize & learn.
          </Text>
        </View>

        {/* Bottom Sheet */}
        <View style={styles.welcomeBottomSheet}>
          <Text style={styles.welcomeSheetTitle}>Welcome!</Text>
          <Text style={styles.welcomeSheetDesc}>
            Discover handcrafted baked goods from verified home bakers near you.
          </Text>

          {/* Log In Button */}
          <AnimatedPressable
            onPress={() => onNavigate('login')}
            onPressIn={() => handlePressIn(loginScale)}
            onPressOut={() => handlePressOut(loginScale)}
            style={[styles.welcomeLoginBtn, loginAnimatedStyle]}
          >
            <Text style={styles.welcomeLoginBtnText}>Log In</Text>
          </AnimatedPressable>

          {/* Sign Up Button */}
          <AnimatedPressable
            onPress={() => onNavigate('signup')}
            onPressIn={() => handlePressIn(signupScale)}
            onPressOut={() => handlePressOut(signupScale)}
            style={[styles.welcomeSignupBtn, signupAnimatedStyle]}
          >
            <Text style={styles.welcomeSignupBtnText}>Sign Up</Text>
          </AnimatedPressable>

          {/* Terms Disclaimer */}
          <Text style={styles.welcomeDisclaimer}>
            By continuing, you agree to our{' '}
            <Text style={styles.disclaimerLink}>Terms of Service</Text> and{' '}
            <Text style={styles.disclaimerLink}>Privacy Policy</Text>
          </Text>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  welcomeContainer: {
    flex: 1,
  },
  welcomeGradient: {
    flex: 1,
    position: 'relative',
  },
  circle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    top: -40,
    right: -60,
  },
  circle2: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    top: 80,
    right: -20,
  },
  welcomeContent: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  welcomeLogoBox: {
    width: 90,
    height: 90,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 24,
    padding: 6,
    marginBottom: 16,
  },
  welcomeLogoImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: -0.3,
    marginBottom: 8,
    fontFamily: 'DM Sans',
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.75,
    maxWidth: 220,
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: 'DM Sans',
  },
  welcomeBottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#f5f4ff',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
  welcomeSheetTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a2e',
    textAlign: 'center',
    letterSpacing: -0.3,
    marginBottom: 8,
    fontFamily: 'DM Sans',
  },
  welcomeSheetDesc: {
    fontSize: 14,
    color: '#9b97c4',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    fontFamily: 'DM Sans',
  },
  welcomeLoginBtn: {
    backgroundColor: '#5c51f3',
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  welcomeLoginBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  welcomeSignupBtn: {
    backgroundColor: '#f5f4ff',
    borderColor: '#e0e0f0',
    borderWidth: 1,
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  welcomeSignupBtnText: {
    color: '#5c51f3',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  welcomeDisclaimer: {
    fontSize: 11,
    color: '#9b97c4',
    textAlign: 'center',
    lineHeight: 16,
    fontFamily: 'DM Sans',
  },
  disclaimerLink: {
    color: '#5c51f3',
    fontWeight: '500',
  },
});
