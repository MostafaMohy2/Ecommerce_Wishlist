import React from 'react';
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { BottomTabBar } from '../../../core/components/BottomTabBar';
import type { HomeTabParamList } from '../../../core/navigation/NavigationTypes';
import { WishlistCartProvider } from '../context/WishlistCartContext';
import { CategoriesTab } from './tabs/CategoriesTab';
import { FavoriteTab } from './tabs/FavoriteTab';
import { HomeTab } from './tabs/HomeTab';
import ProfileTab from './tabs/ProfileTab';

const Tab = createBottomTabNavigator<HomeTabParamList>();

function renderTabBar(props: BottomTabBarProps) {
  return <BottomTabBar {...props} />;
}

export function HomeScreen() {
  return (
    <WishlistCartProvider>
      <Tab.Navigator
        tabBar={renderTabBar}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tab.Screen name="Home" component={HomeTab} />
        <Tab.Screen name="Categories" component={CategoriesTab} />
        <Tab.Screen name="Favorite" component={FavoriteTab} />
        <Tab.Screen name="Profile" component={ProfileTab} />
      </Tab.Navigator>
    </WishlistCartProvider>
  );
}
