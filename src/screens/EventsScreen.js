import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Image, FlatList, Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, Feather } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { events } from '../data/mockData';
import FixtureCard from '../screens/FixturesScreen';
import TableScreen from '../screens/TableScreen';
import ScorersScreen from '../screens/ScorersScreen';
import TeamsScreen from '../screens/TeamsScreen';

const { width } = Dimensions.get('window');

export default function EventsScreen({ navigation }) {
  const [country, setCountry] = useState('United Kingdom');

  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Top Header */}
        <View style={styles.topBar}>
          <Text style={styles.pageTitle}>Events</Text>
          <View style={styles.topIcons}>
            <TouchableOpacity><Ionicons name="search" size={22} color={colors.gold} /></TouchableOpacity>
            <TouchableOpacity><Ionicons name="notifications-outline" size={22} color={colors.gold} /></TouchableOpacity>
          </View>
        </View>

        {/* Location & Calendar Controls */}
        <View style={styles.controls}>
          <TouchableOpacity style={styles.countryPicker}>
            <View style={styles.countryInner}>
              <Text style={{ fontSize: 18 }}>🇬🇧</Text>
              <Text style={styles.countryText}>{country}</Text>
            </View>
            <Ionicons name="chevron-down" size={18} color={colors.gold} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.calBtn}>
            <Ionicons name="calendar" size={20} color={colors.gold} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={events}
          keyExtractor={item => item.id}
          ListHeaderComponent={<FeaturedSportsCard navigation={navigation} />}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <EventCard event={item} onPress={() => navigation.navigate('EventDetail', { event: item })} />
          )}
        />
      </SafeAreaView>
      
      {/* Mock Bottom Tab Bar to match image */}
      <View style={styles.tabBar}>
        <TabItem icon="calendar" label="Events" active />
        <TabItem icon="business-outline" label="Businesses" />
        <TabItem icon="people-outline" label="Community" />
        <TabItem icon="newspaper-outline" label="News" />
        <TabItem icon="person-outline" label="Profile" />
      </View>
    </View>
  );
}

const FeaturedSportsCard = ({ navigation }) => (
  <LinearGradient 
    // This matches the vibrant, slightly yellowish-green from the screenshot
    colors={['#249b57', '#1a6b3d']} 
    start={{ x: 0, y: 0 }} 
    end={{ x: 1, y: 1 }}
    style={styles.featuredCard}
  >
    <View style={styles.featuredHeader}>
      <View style={styles.sportsBadge}>
      <TouchableOpacity 
  activeOpacity={0.8} 
  onPress={() => navigation.navigate('LeagueDetails')}
>
        <Ionicons name="football" size={14} color={colors.gold} />
        <Text style={styles.badgeText}>SPORTS</Text>
        </TouchableOpacity>
      </View>
      
      {/* Updated with the semi-transparent border from your last request */}
      <View style={styles.kenyanBadge}>
        <View style={styles.greenDot} />
        <Text style={styles.kenyanText}>KENYAN</Text>
      </View>
    </View>
    
    <Text style={styles.featuredTitle}>Summer Football Matches</Text>
  </LinearGradient>
);

function EventCard({ event, onPress }) {
  const [liked, setLiked] = useState(event.liked);
  const [saved, setSaved] = useState(event.saved);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.eventCard}>
      <Image source={{ uri: event.image }} style={styles.eventImage} />
      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.9)']} style={styles.eventGrad} />
      <View style={styles.eventContent}>
        <View style={styles.infoCol}>
          <Text style={styles.eventTitle}>{event.title}</Text>
          <Text style={styles.eventMeta}>{event.date}</Text>
          <Text style={styles.eventVenue}>{event.venue} • {event.city}</Text>
        </View>
        <View style={styles.iconRow}>
          <TouchableOpacity onPress={() => setLiked(!liked)}>
            <Ionicons name={liked ? "heart" : "heart-outline"} size={22} color={colors.gold} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setSaved(!saved)}>
            <Ionicons name={saved ? "bookmark" : "bookmark-outline"} size={22} color={colors.gold} />
          </TouchableOpacity>
          <TouchableOpacity><Feather name="share-2" size={20} color={colors.gold} /></TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const TabItem = ({ icon, label, active }) => (
  <View style={styles.tabItem}>
    <Ionicons name={icon} size={22} color={active ? colors.gold : '#888'} />
    <Text style={[styles.tabLabel, active && { color: colors.gold }]}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0B08' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, alignItems: 'center' },
  pageTitle: { color: colors.gold, fontSize: 22, fontWeight: '700' },
  topIcons: { flexDirection: 'row', gap: 15 },
  
  controls: { flexDirection: 'row', paddingHorizontal: 16, gap: 10, marginBottom: 15 },
  countryPicker: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#1A1712', borderRadius: 12, paddingHorizontal: 15, height: 48,
    borderWidth: 1, borderColor: '#2A241A',
  },
  countryInner: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  countryText: { color: '#FFF', fontSize: 14, fontWeight: '600' },
  calBtn: { 
    width: 48, height: 48, backgroundColor: '#1A1712', borderRadius: 12, 
    justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#2A241A' 
  },

  list: { paddingHorizontal: 16, paddingBottom: 100 },
  featuredCard: { height: 120, borderRadius: 22, padding: 20, marginBottom: 15, justifyContent: 'center' },
  featuredHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  sportsBadge: { flexDirection: 'row', gap: 5, alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.3)', padding: 5, borderRadius: 8 },
  badgeText: { color: colors.gold, fontSize: 10, fontWeight: '700' },
  kenyanBadge: { 
  flexDirection: 'row', 
  gap: 4, 
  alignItems: 'center',
  backgroundColor: 'rgba(76, 175, 80, 0.4)', // Dark transparent background
  paddingHorizontal: 8,              // Better spacing
  paddingVertical: 4, 
  borderRadius: 8,
  borderWidth: 2,                    // Add the border width
  borderColor: 'rgba(76, 175, 80, 0.4)' // Semi-transparent Kenyan Green
},
  greenDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#4CAF50' },
  kenyanText: { color: '#4CAF50', fontSize: 10, fontWeight: '800' },
  featuredTitle: { color: '#FFF', fontSize: 20, fontWeight: '800' },

  eventCard: { height: 210, borderRadius: 25, overflow: 'hidden', marginBottom: 15 },
  eventImage: { ...StyleSheet.absoluteFillObject },
  eventGrad: { ...StyleSheet.absoluteFillObject },
  eventContent: { position: 'absolute', bottom: 15, left: 15, right: 15, flexDirection: 'row', alignItems: 'flex-end' },
  infoCol: { flex: 1 },
  eventTitle: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  eventMeta: { color: colors.gold, fontSize: 13, marginVertical: 2 },
  eventVenue: { color: '#888', fontSize: 12 },
  iconRow: { flexDirection: 'row', gap: 15 },

  tabBar: { 
    flexDirection: 'row', height: 75, backgroundColor: '#0D0B08', 
    borderTopWidth: 0.5, borderColor: '#222', paddingBottom: 10 
  },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabLabel: { fontSize: 10, color: '#888', marginTop: 4 }
});