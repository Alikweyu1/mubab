import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { SafeAreaView } from 'react-native-safe-area-context'; // Recommended fix
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

// Tab Screens
import FixturesScreen from './FixturesScreen';
import TableScreen from './TableScreen';
import ScorersScreen from './ScorersScreen';
import TeamsScreen from './TeamsScreen';


const Tab = createMaterialTopTabNavigator();

// 1. Define your TABS configuration
const TABS = [
  { name: 'Fixtures', component: FixturesScreen, label: 'Fixtures' },
  { name: 'Table', component: TableScreen, label: 'Table' },
  { name: 'TopScorers', component: ScorersScreen, label: 'Top Scorers' },
  { name: 'Teams', component: TeamsScreen, label: 'Teams' },
];

export default function LeagueDetailsScreen({ route, navigation }) {
  return (
    <View style={styles.container}>
    <SafeAreaView style={{ flex: 1 }}>
    <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.gold} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>⚽ Kenyan Summer Football</Text>
          <Text style={styles.headerSub}>🇰🇪 UK Friendlies League</Text>
        </View>
        <Ionicons name="share-social-outline" size={24} color={colors.gold} />
      </View>
      <Tab.Navigator>
        
      </Tab.Navigator>
    </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0B08' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    paddingVertical: 15 
  },
  headerTitleContainer: { alignItems: 'center' },
  headerTitle: { color: colors.gold, fontSize: 16, fontWeight: '700' },
  headerSub: { color: '#888', fontSize: 11 },
});