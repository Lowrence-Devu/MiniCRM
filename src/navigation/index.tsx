import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useColorScheme, View, StyleSheet } from 'react-native';
import { IconButton, Text, Surface } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '@/store/useStoreHooks';
import { logout } from '@/store/slices/authSlice';
import { theme } from '@/utils/theme';
import LoginScreen from '@/screens/auth/LoginScreen';
import RegisterScreen from '@/screens/auth/RegisterScreen';
import DashboardScreen from '@/screens/dashboard/DashboardScreen';
import CustomersScreen from '@/screens/customers/CustomersScreen';
import CustomerDetailsScreen from '@/screens/customers/CustomerDetailsScreen';
import LeadsScreen from '@/screens/leads/LeadsScreen';
import LeadFormScreen from '@/screens/leads/LeadFormScreen';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Dashboard: undefined;
  Customers: undefined;
  CustomerDetails: { id: number };
  Leads: { customerId: number } | undefined;
  LeadForm: { customerId?: number; leadId?: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

// Header component with logout
const AppHeader = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(s => s.auth.user);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <Surface style={styles.header} elevation={2}>
      <View style={styles.headerContent}>
        <View style={styles.headerLeft}>
          <Text variant="titleLarge" style={styles.headerTitle}>
            MiniCRM
          </Text>
          {user && (
            <Text variant="bodySmall" style={styles.headerSubtitle}>
              Welcome, {user.name}
            </Text>
          )}
        </View>
        <IconButton
          icon="logout"
          size={24}
          iconColor="#6B7280"
          onPress={handleLogout}
          style={styles.logoutButton}
        />
      </View>
    </Surface>
  );
};

// Wrapper components for tab screens
const DashboardTab = () => (
  <View style={styles.tabContainer}>
    <AppHeader />
    <DashboardScreen />
  </View>
);

const CustomersTab = () => (
  <View style={styles.tabContainer}>
    <AppHeader />
    <CustomersScreen navigation={{} as any} route={{} as any} />
  </View>
);

const LeadsTab = () => (
  <View style={styles.tabContainer}>
    <AppHeader />
    <LeadsScreen navigation={{} as any} route={{} as any} />
  </View>
);

const AppTabs = () => (
  <Tab.Navigator
    screenOptions={{
      tabBarActiveTintColor: theme.colors.primary,
      tabBarInactiveTintColor: theme.colors.gray400,
      tabBarStyle: {
        backgroundColor: theme.colors.white,
        borderTopWidth: 1,
        borderTopColor: theme.colors.gray200,
        paddingBottom: theme.spacing.sm,
        paddingTop: theme.spacing.sm,
        height: 70,
      },
      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: '600',
        marginTop: theme.spacing.xs,
      },
      headerShown: false,
    }}
  >
    <Tab.Screen 
      name="Dashboard" 
      component={DashboardTab}
      options={{
        tabBarIcon: ({ color, size }) => (
          <IconButton icon="view-dashboard" size={size} iconColor={color} />
        ),
      }}
    />
    <Tab.Screen 
      name="Customers" 
      component={CustomersTab}
      options={{
        tabBarIcon: ({ color, size }) => (
          <IconButton icon="account-group" size={size} iconColor={color} />
        ),
      }}
    />
    <Tab.Screen 
      name="Leads" 
      component={LeadsTab}
      options={{
        tabBarIcon: ({ color, size }) => (
          <IconButton icon="chart-line" size={size} iconColor={color} />
        ),
      }}
    />
  </Tab.Navigator>
);

const AppNavigator: React.FC = () => {
  const scheme = useColorScheme();
  const navTheme = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const token = useAppSelector((s) => s.auth.token);
  
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.colors.primary,
          },
          headerTintColor: theme.colors.white,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {!token ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Create Account' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Dashboard" component={AppTabs} options={{ headerShown: false }} />
            <Stack.Screen 
              name="Customers" 
              component={CustomersScreen} 
              options={{ 
                title: 'All Customers',
                headerRight: () => (
                  <IconButton
                    icon="plus"
                    size={24}
                    iconColor="white"
                    onPress={() => {}}
                  />
                ),
              }} 
            />
            <Stack.Screen 
              name="CustomerDetails" 
              component={CustomerDetailsScreen} 
              options={{ title: 'Customer Details' }} 
            />
            <Stack.Screen 
              name="Leads" 
              component={LeadsScreen} 
              options={{ 
                title: 'All Leads',
                headerRight: () => (
                  <IconButton
                    icon="plus"
                    size={24}
                    iconColor="white"
                    onPress={() => {}}
                  />
                ),
              }} 
            />
            <Stack.Screen 
              name="LeadForm" 
              component={LeadFormScreen} 
              options={{ title: 'Lead Form' }} 
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flex: 1,
  },
  header: {
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray200,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontWeight: 'bold',
    color: theme.colors.gray800,
  },
  headerSubtitle: {
    color: theme.colors.gray500,
    marginTop: theme.spacing.xs,
  },
  logoutButton: {
    margin: 0,
  },
});

export default AppNavigator;


