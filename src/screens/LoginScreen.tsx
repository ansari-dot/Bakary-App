import {
  Apple,
  ArrowLeft,
  Battery,
  Cake,
  Check,
  Eye,
  EyeOff,
  Globe,
  Lock,
  Mail,
  Wifi,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface LoginScreenProps {
  onNavigate: (screen: 'welcome' | 'signup') => void;
  onLogin: (email: string) => void;
}

export default function LoginScreen({ onNavigate, onLogin }: LoginScreenProps) {
  // Form State
  const [email, setEmail] = useState('you@example.com');
  const [password, setPassword] = useState('password123');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Animation values
  const logInScale = useSharedValue(1);
  const googleScale = useSharedValue(1);
  const appleScale = useSharedValue(1);

  // Animation styles
  const logInAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logInScale.value }],
  }));

  const googleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: googleScale.value }],
  }));

  const appleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: appleScale.value }],
  }));

  const handlePressIn = (scaleVal: SharedValue<number>) => {
    scaleVal.value = withSpring(0.96, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = (scaleVal: SharedValue<number>) => {
    scaleVal.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  const handleLoginSubmit = () => {
    onLogin(email);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#5c51f3" />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {/* BakeCraft Primary Header */}
        <View style={styles.header}>
          {/* Custom Styled Mobile Status Bar to mimic Design */}
          <View style={styles.statusBarMimic}>
            <Text style={styles.statusBarTime}>9:41</Text>
            <View style={styles.statusBarIcons}>
              <View style={styles.signalIcon}>
                <View style={[styles.signalBar, { height: 3 }]} />
                <View style={[styles.signalBar, { height: 5 }]} />
                <View style={[styles.signalBar, { height: 7 }]} />
                <View style={[styles.signalBar, { height: 9 }]} />
                <View style={[styles.signalBar, { height: 11 }]} />
              </View>
              <Wifi size={13} color="#ffffff" style={styles.iconMargin} />
              <Battery size={15} color="#ffffff" />
            </View>
          </View>

          {/* Login Screen Back Button */}
          <View style={styles.loginBackContainer}>
            <Pressable onPress={() => onNavigate('welcome')} hitSlop={12}>
              <ArrowLeft size={20} color="#ffffff" />
            </Pressable>
          </View>

          {/* Logo Icon and Greeting */}
          <View style={styles.headerContent}>
            <View style={styles.logoBox}>
              <Cake size={32} color="#5c51f3" />
            </View>
            <Text style={styles.headerTitle}>Welcome back!</Text>
            <Text style={styles.headerSubtitle}>Sign in to your BakeCraft account</Text>
          </View>
        </View>

        {/* Login Form Container */}
        <View style={styles.formContainer}>
          {/* Email Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <Mail size={17} color="#7a798a" style={styles.inputIconLeft} />
              <TextInput
                style={styles.textInput}
                placeholder="you@example.com"
                placeholderTextColor="#7a798a"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Password</Text>
            <View style={styles.inputWrapper}>
              <Lock size={17} color="#7a798a" style={styles.inputIconLeft} />
              <TextInput
                style={styles.textInput}
                placeholder="••••••••"
                placeholderTextColor="#7a798a"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!passwordVisible}
                autoCapitalize="none"
              />
              <Pressable onPress={() => setPasswordVisible(!passwordVisible)} hitSlop={8}>
                {passwordVisible ? (
                  <EyeOff size={17} color="#7a798a" />
                ) : (
                  <Eye size={17} color="#7a798a" />
                )}
              </Pressable>
            </View>
          </View>

          {/* Remember Me & Forgot Password */}
          <View style={styles.optionsRow}>
            <Pressable
              style={styles.rememberMeContainer}
              onPress={() => setRememberMe(!rememberMe)}
            >
              <View
                style={[
                  styles.checkbox,
                  {
                    backgroundColor: rememberMe ? '#5c51f3' : 'transparent',
                    borderColor: rememberMe ? '#5c51f3' : '#e2e0ff',
                  },
                ]}
              >
                {rememberMe && <Check size={12} color="#ffffff" strokeWidth={3} />}
              </View>
              <Text style={styles.optionsText}>Remember me</Text>
            </Pressable>

            <Pressable>
              <Text style={styles.forgotPasswordText}>Forgot password?</Text>
            </Pressable>
          </View>

          {/* Log In Button */}
          <AnimatedPressable
            onPress={handleLoginSubmit}
            onPressIn={() => handlePressIn(logInScale)}
            onPressOut={() => handlePressOut(logInScale)}
            style={[styles.loginBtn, logInAnimatedStyle]}
          >
            <Text style={styles.loginBtnText}>Log In</Text>
          </AnimatedPressable>

          {/* Social Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Logins */}
          <View style={styles.socialRow}>
            <AnimatedPressable
              onPress={handleLoginSubmit}
              onPressIn={() => handlePressIn(googleScale)}
              onPressOut={() => handlePressOut(googleScale)}
              style={[styles.socialBtn, googleAnimatedStyle]}
            >
              <Globe size={18} color="#1c1b24" />
              <Text style={styles.socialBtnText}>Google</Text>
            </AnimatedPressable>

            <AnimatedPressable
              onPress={handleLoginSubmit}
              onPressIn={() => handlePressIn(appleScale)}
              onPressOut={() => handlePressOut(appleScale)}
              style={[styles.socialBtn, appleAnimatedStyle]}
            >
              <Apple size={18} color="#1c1b24" />
              <Text style={styles.socialBtnText}>Apple</Text>
            </AnimatedPressable>
          </View>

          {/* Sign Up Redirect */}
          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Pressable onPress={() => onNavigate('signup')}>
              <Text style={styles.signUpLink}>Sign Up</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f3ff',
  },
  scrollContainer: {
    flexGrow: 1,
    maxWidth: 375,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    backgroundColor: '#5c51f3',
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  statusBarMimic: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  statusBarTime: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  statusBarIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconMargin: {
    marginRight: 4,
    marginLeft: 4,
  },
  signalIcon: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: 14,
    height: 14,
    justifyContent: 'space-between',
  },
  signalBar: {
    width: 2,
    backgroundColor: '#ffffff',
    borderRadius: 0.5,
  },
  loginBackContainer: {
    paddingHorizontal: 24,
    paddingTop: 4,
    paddingBottom: 12,
  },
  headerContent: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoBox: {
    width: 60,
    height: 60,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
    fontFamily: 'DM Sans',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#eeeeff',
    fontFamily: 'DM Sans',
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 32,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1c1b24',
    marginBottom: 8,
    fontFamily: 'DM Sans',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eeeeff',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
  },
  inputIconLeft: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionsText: {
    fontSize: 13,
    color: '#7a798a',
    marginLeft: 8,
    fontFamily: 'DM Sans',
  },
  forgotPasswordText: {
    fontSize: 13,
    color: '#5c51f3',
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  loginBtn: {
    backgroundColor: '#5c51f3',
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  loginBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
    fontFamily: 'DM Sans',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e2e0ff',
  },
  dividerText: {
    fontSize: 13,
    color: '#7a798a',
    paddingHorizontal: 12,
    fontFamily: 'DM Sans',
  },
  socialRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 28,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderColor: '#e2e0ff',
    borderWidth: 1,
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  socialBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1c1b24',
    fontFamily: 'DM Sans',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#7a798a',
    fontFamily: 'DM Sans',
  },
  signUpLink: {
    fontSize: 13,
    color: '#5c51f3',
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
});
