// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

// // Screen Imports
// import FixturesScreen from '../screens/FixturesScreen';
// import TableScreen from '../screens/TableScreen';
// import ScorersScreen from '../screens/ScorersScreen';
// import TeamsScreen from '../screens/TeamsScreen';
// import LeagueDetailsScreen from '../screens/LeagueDetailsScreen'; // The wrapper with header

// const Stack = createNativeStackNavigator();
// const Tab = createBottomTabNavigator();
// const FootballTab = createMaterialTopTabNavigator();

// /**
//  * 1. Define the Football Tabs Configuration
//  * This keeps your tab logic clean and swipable.
//  */
// const FOOTBALL_TABS = [
//   { name: 'Fixtures', component: FixturesScreen, label: 'Fixtures' },
//   { name: 'Table', component: TableScreen, label: 'Table' },
//   { name: 'TopScorers', component: ScorersScreen, label: 'Top Scorers' },
//   { name: 'Teams', component: TeamsScreen, label: 'Teams' },
// ];

// /**
//  * 2. This represents the swipable content AREA
//  */
// export function FootballLeagueTabs() {
//   return (
//     <FootballTab.Navigator
//       screenOptions={{
//         tabBarScrollEnabled: true, // Prevents "Top Scorers" from being squashed
//         tabBarStyle: { backgroundColor: '#0D0B08', elevation: 0, shadowOpacity: 0 },
//         tabBarActiveTintColor: '#FFD700', 
//         tabBarInactiveTintColor: '#888888',
//         tabBarIndicatorStyle: { backgroundColor: '#FFD700', height: 3 },
//         tabBarLabelStyle: { fontSize: 12, fontWeight: '700', textTransform: 'none' },
//         tabBarItemStyle: { width: 'auto', minWidth: 100 },
//       }}
//     >
//       {FOOTBALL_TABS.map((tab) => (
//         <FootballTab.Screen 
//           key={tab.name}
//           name={tab.name} 
//           component={tab.component} 
//           options={{ tabBarLabel: tab.label }} 
//         />
//       ))}
//     </FootballTab.Navigator>
//   );
// }