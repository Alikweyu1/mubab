import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { GoldButton, OutlineButton } from '../components/UI';

export default function EventDetailScreen({ route, navigation }) {
  const { event } = route.params;
  const [liked, setLiked] = useState(event.liked);
  const [saved, setSaved] = useState(event.saved);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero image */}
        <View style={styles.hero}>
          <Image source={{ uri: event.image }} style={styles.heroImg} />
          <LinearGradient colors={['rgba(13,11,8,0.5)', 'transparent', 'rgba(13,11,8,0.9)']}
            style={StyleSheet.absoluteFill} />
          {/* Top nav */}
          <SafeAreaView style={styles.heroNav}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navBtn}>
              <Text style={styles.navBtnText}>‹</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navBtn}>
              <Text style={{ color: colors.gold, fontSize: 18 }}>⤴</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        <View style={styles.body}>
          {/* Title */}
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.meta}>{event.date}</Text>
          <Text style={styles.venue}>{event.venue} · {event.city}</Text>

          {/* Action buttons */}
          <View style={styles.actions}>
            <TouchableOpacity onPress={() => setLiked(!liked)} style={styles.actionBtn}>
              <Text style={{ fontSize: 16, color: liked ? colors.gold : colors.textSecondary }}>♥</Text>
              <Text style={[styles.actionText, liked && { color: colors.gold }]}>Like</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setSaved(!saved)} style={styles.actionBtn}>
              <Text style={{ fontSize: 14, color: saved ? colors.gold : colors.textSecondary }}>🔖</Text>
              <Text style={[styles.actionText, saved && { color: colors.gold }]}>Save</Text>
            </TouchableOpacity>
            <GoldButton title="🎫  Get Tickets" onPress={() => {}} style={styles.ticketBtn} />
          </View>

          {/* Description */}
          <Text style={styles.desc}>{event.description}</Text>

          {/* Map placeholder */}
          <View style={styles.mapBox}>
            <LinearGradient colors={['#1A2A1A', '#0F1F0F']} style={styles.mapGrad} />
            <Text style={{ fontSize: 40, position: 'absolute' }}>📍</Text>
            <View style={styles.mapPin} />
          </View>

          {/* Address */}
          <View style={styles.addressRow}>
            <Text style={{ fontSize: 14, color: colors.gold }}>📍</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.addressName}>{event.venue}</Text>
              <Text style={styles.addressText}>{event.address}</Text>
            </View>
            <TouchableOpacity style={styles.pinBtn}><Text style={{ color: colors.gold }}>📌</Text></TouchableOpacity>
          </View>

          {/* Organizer */}
          <Text style={styles.orgLabel}>Organized by:</Text>
          <View style={styles.orgRow}>
            <View style={styles.orgAvatar}>
              <Text style={{ fontSize: 20 }}>👤</Text>
            </View>
            <Text style={styles.orgName}>{event.organizer}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  hero: { height: 300 },
  heroImg: { width: '100%', height: '100%' },
  heroNav: {
    position: 'absolute', top: 0, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'space-between', padding: 16,
  },
  navBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(13,11,8,0.7)', alignItems: 'center', justifyContent: 'center',
  },
  navBtnText: { color: colors.gold, fontSize: 26, lineHeight: 32 },
  body: { padding: 20 },
  title: { color: colors.white, fontSize: 22, fontWeight: '700', marginBottom: 6 },
  meta: { color: colors.gold, fontSize: 14, marginBottom: 4 },
  venue: { color: colors.textSecondary, fontSize: 14, marginBottom: 20 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 },
  actionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: colors.bgCard, borderRadius: 10, borderWidth: 1,
    borderColor: colors.border, paddingVertical: 10, paddingHorizontal: 16,
  },
  actionText: { color: colors.textSecondary, fontSize: 13, fontWeight: '500' },
  ticketBtn: { flex: 1 },
  desc: { color: colors.textSecondary, fontSize: 14, lineHeight: 22, marginBottom: 20 },
  mapBox: {
    height: 160, borderRadius: 14, overflow: 'hidden', marginBottom: 0,
    backgroundColor: colors.bgCard, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.border,
  },
  mapGrad: { ...StyleSheet.absoluteFill },
  mapPin: {
    width: 20, height: 20, borderRadius: 10,
    backgroundColor: colors.gold, position: 'absolute', top: '45%',
  },
  addressRow: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 12,
    backgroundColor: colors.bgCard, borderRadius: 12, padding: 14,
    borderWidth: 1, borderColor: colors.border, marginBottom: 20, marginTop: 12,
  },
  addressName: { color: colors.textPrimary, fontSize: 14, fontWeight: '600', marginBottom: 2 },
  addressText: { color: colors.textSecondary, fontSize: 12 },
  pinBtn: { padding: 4 },
  orgLabel: { color: colors.textMuted, fontSize: 12, marginBottom: 10 },
  orgRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 30 },
  orgAvatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.borderGold,
    alignItems: 'center', justifyContent: 'center',
  },
  orgName: { color: colors.gold, fontSize: 15, fontWeight: '600' },
});
