import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { isFeatureEnabled } from '../config/AppConfig';

import LoginScreen from '../screens/LoginScreen';
import FeedScreen from '../screens/FeedScreen';
import CreatePostScreen from '../screens/CreatePostScreen';
import AdminDashboardScreen from '../screens/AdminDashboardScreen';
import SourceManagementScreen from '../screens/SourceManagementScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import NotificationScreen from '../screens/NotificationScreen';
import NewsScreen from '../screens/NewsScreen';
import ExploreScreen from '../screens/ExploreScreen';
import AboutScreen from '../screens/AboutScreen';
import Theme from '../theme/Theme';

import { useAuthStore } from '../store/authStore';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const FeedIcon = ({ color, size }: { color: string; size: number }) => (
  <Ionicons name="home-outline" size={size} color={color} />
);

const NewsIcon = ({ color, size }: { color: string; size: number }) => (
  <Ionicons name="newspaper-outline" size={size} color={color} />
);

const ExploreIcon = ({ color, size }: { color: string; size: number }) => (
  <Ionicons name="compass-outline" size={size} color={color} />
);

const NotificationsIcon = ({ color, size }: { color: string; size: number }) => (
  <Ionicons name="notifications-outline" size={size} color={color} />
);

const ProfileIcon = ({ color, size }: { color: string; size: number }) => (
  <Ionicons name="person-outline" size={size} color={color} />
);

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: Theme.COLORS.primary,
        tabBarInactiveTintColor: Theme.COLORS.gray500,
        headerStyle: {
          backgroundColor: Theme.COLORS.white,
        },
        headerTitleStyle: {
          fontFamily: Theme.TYPOGRAPHY.fontFamily.heading,
          fontSize: Theme.TYPOGRAPHY.size.h3,
        }
      }}
    >
      <Tab.Screen
        name="Feed"
        component={FeedScreen}
        options={{
          title: 'Updates',
          tabBarLabel: 'Updates',
          tabBarIcon: FeedIcon,
        }}
      />
      {isFeatureEnabled('ENABLE_NEWS') && (
        <Tab.Screen
          name="News"
          component={NewsScreen}
          options={{
            title: 'News Feed',
            tabBarLabel: 'News',
            tabBarIcon: NewsIcon,
          }}
        />
      )}
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{
          title: 'Explore',
          tabBarLabel: 'Explore',
          tabBarIcon: ExploreIcon,
        }}
      />
      {isFeatureEnabled('ENABLE_NOTIFICATIONS') && (
        <Tab.Screen
          name="Notifications"
          component={NotificationScreen}
          options={{
            title: 'Notifications',
            tabBarLabel: 'Notifications',
            tabBarIcon: NotificationsIcon,
          }}
        />
      )}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'My Profile',
          tabBarLabel: 'Profile',
          tabBarIcon: ProfileIcon,
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  const isAdmin = useAuthStore((state) => state.isAdmin);

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: Theme.COLORS.white,
        },
        headerTitleStyle: {
          fontFamily: Theme.TYPOGRAPHY.fontFamily.heading,
          fontSize: Theme.TYPOGRAPHY.size.h3,
        },
        headerTintColor: Theme.COLORS.textMain,
      }}
    >
      <Stack.Screen
        name="Main"
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CreatePost"
        component={CreatePostScreen}
        options={{ title: 'Create Update' }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{ title: 'About the App' }}
      />
      {isAdmin && (
        <>
          <Stack.Screen
            name="AdminDashboard"
            component={AdminDashboardScreen}
            options={{ title: 'Moderation Console' }}
          />
          <Stack.Screen
            name="SourceManagement"
            component={SourceManagementScreen}
            options={{ title: 'News Sources' }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;
