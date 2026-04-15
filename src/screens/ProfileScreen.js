import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { GoldButton, StarRating } from '../components/UI';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          {/* Header banner */}
          <View style={styles.banner}>
            <LinearGradient colors={['rgba(201,168,76,0.2)', 'rgba(13,11,8,0.8)']}
              style={StyleSheet.absoluteFill} />
            {/* Avatar */}
            <View style={styles.avatarWrap}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200' }}
                style={styles.avatar}
              />
              <View style={styles.onlineDot} />
            </View>
            <Text style={styles.name}>Mary Njeri</Text>
            <Text style={styles.location}>📍 London, UK</Text>
            <View style={styles.badgeRow}>
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>⭐ Verified Member</Text>
              </View>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            {[['3', 'Businesses'], ['12', 'Events Attended'], ['248', 'Community Posts']].map(([val, lbl]) => (
              <View key={lbl} style={styles.statItem}>
                <Text style={styles.statVal}>{val}</Text>
                <Text style={styles.statLbl}>{lbl}</Text>
              </View>
            ))}
          </View>

          {/* Actions */}
          <View style={styles.actionRow}>
            <GoldButton title="Edit Profile" onPress={() => {}} style={{ flex: 1 }} />
            <TouchableOpacity style={styles.shareBtn}>
              <Text style={{ color: colors.gold, fontSize: 18 }}>⤴</Text>
            </TouchableOpacity>
          </View>

          {/* Menu items */}
          <View style={styles.menu}>
            {MENU_ITEMS.map(item => (
              <TouchableOpacity key={item.label} style={styles.menuItem}
                onPress={() => item.key === 'saved_businesses' ? navigation.navigate('SavedBusinesses') : null}
                activeOpacity={0.7}>
                <View style={styles.menuIcon}>
                  <Text style={{ fontSize: 16 }}>{item.icon}</Text>
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={{ color: colors.textMuted, fontSize: 18 }}>›</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Logout */}
          <TouchableOpacity onPress={() => navigation.replace('Login')}
            style={styles.logoutBtn} activeOpacity={0.8}>
            <LinearGradient colors={['rgba(239,68,68,0.15)', 'rgba(239,68,68,0.05)']}
              style={StyleSheet.absoluteFill} />
            <Text style={{ fontSize: 16 }}>🚪</Text>
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const MENU_ITEMS = [
  { icon: '🎫', label: 'My Events', key: 'my_events' },
  { icon: '🔖', label: 'Saved Events', key: 'saved_events' },
  { icon: '🏪', label: 'My Businesses', key: 'my_businesses' },
  { icon: '💾', label: 'Saved Businesses', key: 'saved_businesses' },
  { icon: '💬', label: 'Messages', key: 'messages' },
  { icon: '🔔', label: 'Notifications', key: 'notifs' },
  { icon: '🔒', label: 'Privacy & Security', key: 'privacy' },
  { icon: '⚙️', label: 'Settings', key: 'settings' },
  { icon: '❓', label: 'Help & Support', key: 'help' },
];

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  banner: {
    alignItems: 'center', paddingTop: 30, paddingBottom: 24,
    borderBottomWidth: 1, borderBottomColor: colors.border, marginBottom: 0,
  },
  avatarWrap: { position: 'relative', marginBottom: 12 },
  avatar: {
    width: 100, height: 100, borderRadius: 50,
    borderWidth: 3, borderColor: colors.gold,
  },
  onlineDot: {
    position: 'absolute', bottom: 4, right: 4,
    width: 14, height: 14, borderRadius: 7,
    backgroundColor: '#4CAF50', borderWidth: 2, borderColor: colors.bg,
  },
  name: { color: colors.textPrimary, fontSize: 22, fontWeight: '700', marginBottom: 4 },
  location: { color: colors.textSecondary, fontSize: 14, marginBottom: 10 },
  badgeRow: { flexDirection: 'row', gap: 8 },
  verifiedBadge: {
    backgroundColor: 'rgba(201,168,76,0.15)', borderRadius: 20,
    borderWidth: 1, borderColor: colors.borderGold,
    paddingHorizontal: 12, paddingVertical: 4,
  },
  verifiedText: { color: colors.gold, fontSize: 12, fontWeight: '600' },
  statsRow: {
    flexDirection: 'row', backgroundColor: colors.bgCard,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  statItem: { flex: 1, alignItems: 'center', paddingVertical: 18, borderRightWidth: 1, borderRightColor: colors.border },
  statVal: { color: colors.gold, fontSize: 22, fontWeight: '700', marginBottom: 2 },
  statLbl: { color: colors.textMuted, fontSize: 11 },
  actionRow: { flexDirection: 'row', gap: 10, padding: 16 },
  shareBtn: {
    width: 50, height: 50, borderRadius: 12, borderWidth: 1,
    borderColor: colors.borderGold, backgroundColor: colors.bgCard,
    alignItems: 'center', justifyContent: 'center',
  },
  menu: { paddingHorizontal: 16 },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  menuIcon: {
    width: 38, height: 38, borderRadius: 10,
    backgroundColor: colors.bgInput, borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  menuLabel: { flex: 1, color: colors.textPrimary, fontSize: 15 },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    marginHorizontal: 16, marginTop: 16, padding: 16,
    borderRadius: 12, borderWidth: 1, borderColor: 'rgba(239,68,68,0.2)',
    overflow: 'hidden',
  },
  logoutText: { color: '#EF4444', fontSize: 15, fontWeight: '600' },
});
