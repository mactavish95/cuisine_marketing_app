/**
 * Bottom tab navigator with 5 main sections + stack navigators per section.
 * iOS-first design; safe area handling via react-native-safe-area-context.
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import DashboardScreen from '../../screens/Dashboard/DashboardScreen';
import CustomerSegmentsScreen from '../../screens/CustomerSegments/CustomerSegmentsScreen';
import CampaignsScreen from '../../screens/Campaigns/CampaignsScreen';
import OfferEngineScreen from '../../screens/Campaigns/OfferEngineScreen';
import LoyaltyOffersScreen from '../../screens/LoyaltyOffers/LoyaltyOffersScreen';
import EventCalendarScreen from '../../screens/EventCalendar/EventCalendarScreen';
import SurveyManagerScreen from '../../screens/SurveyManager/SurveyManagerScreen';
import AnalyticsScreen from '../../screens/Analytics/AnalyticsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const ACTIVE_COLOR = '#E8472A';
const INACTIVE_COLOR = '#9E9E9E';
const HEADER_BG = '#1A1A2E';

function CampaignsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: HEADER_BG },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="CampaignsList" component={CampaignsScreen} options={{ title: 'Campaigns' }} />
      <Stack.Screen name="OfferEngine" component={OfferEngineScreen} options={{ title: 'Offer Engine' }} />
      <Stack.Screen name="SurveyManager" component={SurveyManagerScreen} options={{ title: 'Survey Manager' }} />
      <Stack.Screen name="Analytics" component={AnalyticsScreen} options={{ title: 'Analytics' }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: HEADER_BG },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '700', fontSize: 18 },
        tabBarActiveTintColor: ACTIVE_COLOR,
        tabBarInactiveTintColor: INACTIVE_COLOR,
        tabBarStyle: {
          backgroundColor: '#1A1A2E',
          borderTopColor: '#2D2D44',
          paddingBottom: 6,
          height: 62,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, string> = {
            Dashboard: 'view-dashboard',
            Segments: 'account-group',
            Campaigns: 'bullhorn',
            Loyalty: 'star-circle',
            Calendar: 'calendar-star',
          };
          return (
            <MaterialCommunityIcons
              name={icons[route.name] as any}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ title: 'Dashboard', headerTitle: 'Cuisine Marketing' }}
      />
      <Tab.Screen
        name="Segments"
        component={CustomerSegmentsScreen}
        options={{ title: 'Segments', headerTitle: 'Customer Segments' }}
      />
      <Tab.Screen
        name="Campaigns"
        component={CampaignsStack}
        options={{ title: 'Campaigns', headerShown: false }}
      />
      <Tab.Screen
        name="Loyalty"
        component={LoyaltyOffersScreen}
        options={{ title: 'Loyalty', headerTitle: 'Loyalty & Offers' }}
      />
      <Tab.Screen
        name="Calendar"
        component={EventCalendarScreen}
        options={{ title: 'Calendar', headerTitle: 'Event Calendar 2026' }}
      />
    </Tab.Navigator>
  );
}
