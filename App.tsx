import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { Provider as PaperProvider, MD3LightTheme, configureFonts } from 'react-native-paper';
import AppNavigator from '@/navigation';
import { useEffect } from 'react';
import { restoreToken } from '@/store/slices/authSlice';
import { getToken } from '@/services/authStorage';
import { store } from '@/store/store';
import { theme } from '@/utils/theme';

// Configure custom theme for React Native Paper
const customTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: theme.colors.primary,
    primaryContainer: theme.colors.primaryLight,
    secondary: theme.colors.secondary,
    secondaryContainer: theme.colors.secondaryLight,
    surface: theme.colors.white,
    surfaceVariant: theme.colors.gray100,
    background: theme.colors.gray50,
    error: theme.colors.error,
    onPrimary: theme.colors.white,
    onSecondary: theme.colors.white,
    onSurface: theme.colors.gray800,
    onBackground: theme.colors.gray800,
    outline: theme.colors.gray300,
    outlineVariant: theme.colors.gray200,
  },
  roundness: theme.borderRadius.md,
};

export default function App() {
  useEffect(() => {
    (async () => {
      const token = await getToken();
      store.dispatch(restoreToken(token));
    })();
  }, []);
  
  return (
    <Provider store={store}>
      <PaperProvider theme={customTheme}>
        <AppNavigator />
        <StatusBar style="auto" />
      </PaperProvider>
    </Provider>
  );
}

// removed default styles
