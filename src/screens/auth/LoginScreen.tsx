import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, KeyboardAvoidingView, Platform, ScrollView, Animated } from 'react-native';
import { Button, TextInput, Text, HelperText, Card, Surface, IconButton } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '@/store/useStoreHooks';
import { login } from '@/store/slices/authSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation';
import { Formik } from 'formik';
import { LinearGradient } from 'expo-linear-gradient';
import * as Yup from 'yup';
import { theme } from '@/utils/theme';

const { width, height } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));
  const { isLoading, error } = useAppSelector(s => s.auth);
  
  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  
  const schema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().min(4).required('Required'),
  });

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient
        colors={theme.gradients.primary as [string, string]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Background Pattern */}
        <View style={styles.backgroundPattern}>
          <View style={[styles.circle, styles.circle1]} />
          <View style={[styles.circle, styles.circle2]} />
          <View style={[styles.circle, styles.circle3]} />
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent} 
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <Animated.View 
            style={[
              styles.content,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Header Section */}
            <View style={styles.header}>
              <Animated.View style={[styles.logoContainer, { opacity: fadeAnim }]}>
                <LinearGradient
                  colors={['#ffffff', '#f8fafc']}
                  style={styles.logo}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.logoText}>CRM</Text>
                  <View style={styles.logoAccent} />
                </LinearGradient>
              </Animated.View>
              
              <Text style={styles.welcomeTitle}>Welcome Back</Text>
              <Text style={styles.welcomeSubtitle}>
                Sign in to continue your journey
              </Text>
            </View>

            {/* Login Form */}
            <Card style={styles.formCard}>
              <Card.Content style={styles.formContent}>
                <Formik
                  initialValues={{ email: '', password: '' }}
                  validationSchema={schema}
                  onSubmit={async values => {
                    await dispatch(login(values));
                    navigation.replace('Dashboard');
                  }}
                >
                  {({ handleChange, handleSubmit, values, errors, touched, isSubmitting }) => (
                    <View style={styles.form}>
                      <Text variant="headlineSmall" style={styles.formTitle}>
                        Sign In
                      </Text>
                      
                      <View style={styles.inputContainer}>
                        <TextInput
                          label="Email Address"
                          value={values.email}
                          onChangeText={handleChange('email')}
                          autoCapitalize="none"
                          keyboardType="email-address"
                          mode="outlined"
                          style={styles.input}
                          left={<TextInput.Icon icon="email-outline" />}
                          error={!!(touched.email && errors.email)}
                          outlineColor={theme.colors.gray300}
                          activeOutlineColor={theme.colors.primary}
                          textColor={theme.colors.gray800}
                        />
                        <HelperText type="error" visible={!!(touched.email && errors.email)}>
                          {touched.email && errors.email}
                        </HelperText>
                      </View>

                      <View style={styles.inputContainer}>
                        <TextInput
                          label="Password"
                          value={values.password}
                          onChangeText={handleChange('password')}
                          secureTextEntry={!showPassword}
                          mode="outlined"
                          style={styles.input}
                          left={<TextInput.Icon icon="lock-outline" />}
                          right={
                            <TextInput.Icon 
                              icon={showPassword ? "eye-off-outline" : "eye-outline"} 
                              onPress={() => setShowPassword(!showPassword)}
                            />
                          }
                          error={!!(touched.password && errors.password)}
                          outlineColor={theme.colors.gray300}
                          activeOutlineColor={theme.colors.primary}
                          textColor={theme.colors.gray800}
                        />
                        <HelperText type="error" visible={!!(touched.password && errors.password)}>
                          {touched.password && errors.password}
                        </HelperText>
                      </View>

                      {error && (
                        <View style={styles.errorContainer}>
                          <HelperText type="error" visible={!!error}>
                            {error}
                          </HelperText>
                        </View>
                      )}

                      <Button
                        mode="contained"
                        onPress={() => handleSubmit()}
                        loading={isSubmitting || isLoading}
                        disabled={isSubmitting || isLoading}
                        style={styles.loginButton}
                        contentStyle={styles.buttonContent}
                        buttonColor={theme.colors.primary}
                        textColor={theme.colors.white}
                      >
                        {isLoading ? 'Signing In...' : 'Sign In'}
                      </Button>

                      <View style={styles.divider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>or</Text>
                        <View style={styles.dividerLine} />
                      </View>

                      <Button
                        mode="outlined"
                        onPress={() => navigation.navigate('Register')}
                        style={styles.registerButton}
                        contentStyle={styles.buttonContent}
                        textColor={theme.colors.primary}
                      >
                        Create Account
                      </Button>
                    </View>
                  )}
                </Formik>
              </Card.Content>
            </Card>

            {/* Demo Credentials */}
            <Card style={styles.demoCard}>
              <Card.Content>
                <View style={styles.demoHeader}>
                  <IconButton icon="information-outline" size={20} iconColor={theme.colors.info} />
                  <Text variant="titleMedium" style={styles.demoTitle}>
                    Demo Credentials
                  </Text>
                </View>
                <View style={styles.demoCredentials}>
                  <View style={styles.demoItem}>
                    <View style={styles.demoBadge}>
                      <Text style={styles.demoBadgeText}>Admin</Text>
                    </View>
                    <Text style={styles.demoValue}>admin@example.com</Text>
                  </View>
                  <View style={styles.demoItem}>
                    <View style={styles.demoBadge}>
                      <Text style={styles.demoBadgeText}>User</Text>
                    </View>
                    <Text style={styles.demoValue}>user@example.com</Text>
                  </View>
                  <Text style={styles.demoNote}>Use any password to sign in</Text>
                </View>
              </Card.Content>
            </Card>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  circle: {
    position: 'absolute',
    borderRadius: 9999,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  circle1: {
    width: 200,
    height: 200,
    top: -100,
    right: -100,
  },
  circle2: {
    width: 150,
    height: 150,
    bottom: -75,
    left: -75,
  },
  circle3: {
    width: 100,
    height: 100,
    top: '30%',
    right: -50,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: theme.spacing.lg,
    minHeight: height,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xxl,
  },
  logoContainer: {
    marginBottom: theme.spacing.lg,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: theme.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    ...theme.shadows.lg,
  },
  logoText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: theme.colors.primary,
    zIndex: 2,
  },
  logoAccent: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.accent,
    top: 15,
    right: 15,
    opacity: 0.8,
  },
  welcomeTitle: {
    fontSize: theme.typography.h1.fontSize,
    fontWeight: 'bold' as const,
    color: theme.colors.white,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: theme.typography.body1.fontSize,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: theme.typography.body1.lineHeight,
  },
  formCard: {
    borderRadius: theme.borderRadius.xl,
    backgroundColor: theme.colors.white,
    ...theme.shadows.xl,
    marginBottom: theme.spacing.lg,
  },
  formContent: {
    padding: theme.spacing.xl,
  },
  form: {
    gap: theme.spacing.lg,
  },
  formTitle: {
    textAlign: 'center',
    marginBottom: theme.spacing.md,
    fontWeight: 'bold',
    color: theme.colors.gray800,
  },
  inputContainer: {
    gap: theme.spacing.xs,
  },
  input: {
    backgroundColor: theme.colors.white,
  },
  loginButton: {
    marginTop: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.md,
  },
  buttonContent: {
    paddingVertical: theme.spacing.md,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.gray200,
  },
  dividerText: {
    marginHorizontal: theme.spacing.lg,
    color: theme.colors.gray500,
    fontSize: theme.typography.body2.fontSize,
  },
  registerButton: {
    borderRadius: theme.borderRadius.md,
  },
  demoCard: {
    borderRadius: theme.borderRadius.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    ...theme.shadows.lg,
  },
  demoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  demoTitle: {
    fontWeight: 'bold',
    color: theme.colors.gray800,
    marginLeft: theme.spacing.xs,
  },
  demoCredentials: {
    gap: theme.spacing.md,
  },
  demoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.gray50,
    borderRadius: theme.borderRadius.md,
  },
  demoBadge: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  demoBadgeText: {
    color: theme.colors.white,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  demoValue: {
    color: theme.colors.gray700,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    fontSize: theme.typography.body2.fontSize,
  },
  demoNote: {
    textAlign: 'center',
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.gray500,
    marginTop: theme.spacing.xs,
    fontStyle: 'italic',
  },
  errorContainer: {
    marginTop: theme.spacing.sm,
  },
});

export default LoginScreen;


