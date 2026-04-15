import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Image, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { TabSelector, StarRating, Badge, GoldButton, OutlineButton } from '../components/UI';
import { businesses } from '../data/mockData';

// ── Businesses List ───────────────────────────────────────────────
export function BusinessesScreen({ navigation }) {
  const [country, setCountry] = useState('UK');
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Food', 'Beauty', 'Events', 'Professionals'];

  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.topBar}>
          <Text style={styles.pageTitle}>Businesses</Text>
          <View style={styles.topIcons}>
            <TouchableOpacity style={styles.iconBtn}><Text style={styles.iconText}>🔍</Text></TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}><Text style={styles.iconText}>🔔</Text></TouchableOpacity>
          </View>
        </View>

        <View style={styles.controls}>
          <TabSelector tabs={['UK', 'Australia']} selected={country} onSelect={setCountry} />
          <View style={styles.cityRow}>
            <TouchableOpacity style={styles.cityPicker}>
              <Text style={styles.cityText}>All Cities ▾</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.calBtn}>
              <Text style={{ fontSize: 16 }}>🔍</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {filters.map(f => (
              <TouchableOpacity key={f} onPress={() => setActiveFilter(f)}
                style={[styles.filterPill, activeFilter === f && styles.filterPillActive]}>
                {activeFilter === f && (
                  <LinearGradient colors={['#E8C97A', '#C9A84C']}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill} />
                )}
                <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>{f}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <FlatList
          data={businesses}
          keyExtractor={i => i.id}
          contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <BusinessCard business={item}
              onPress={() => navigation.navigate('BusinessDetail', { business: item })} />
          )}
        />
      </SafeAreaView>
    </View>
  );
}

function BusinessCard({ business, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.bizCard}>
      <Image source={{ uri: business.image }} style={styles.bizImage} />
      <LinearGradient colors={['transparent', 'rgba(13,11,8,0.95)']}
        style={[StyleSheet.absoluteFill, styles.bizGrad]} />
      <TouchableOpacity style={styles.bizShare}><Text style={{ color: colors.white, fontSize: 16 }}>⤴</Text></TouchableOpacity>
      <View style={styles.bizBottom}>
        <Text style={styles.bizName}>{business.name}</Text>
        <Text style={styles.bizCategory}>{business.category} · {business.city}</Text>
        <View style={styles.bizActions}>
          <TouchableOpacity style={styles.bizBtn}>
            <Text style={styles.bizBtnIcon}>📞</Text>
            <Text style={styles.bizBtnText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.bizBtn}>
            <Text style={styles.bizBtnIcon}>💬</Text>
            <Text style={styles.bizBtnText}>WhatsApp</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.bizBtnOutline}>
            <Text style={styles.bizBtnOutlineText}>📍 Directions</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ── Business Detail ────────────────────────────────────────────────
export function BusinessDetailScreen({ route, navigation }) {
  const { business } = route.params;
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.bdHero}>
          <Image source={{ uri: business.image }} style={{ width: '100%', height: '100%' }} />
          <LinearGradient colors={['rgba(13,11,8,0.5)', 'transparent']}
            style={[StyleSheet.absoluteFill, { height: 100 }]} />
          <SafeAreaView style={styles.bdNav}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navBtn}>
              <Text style={styles.navBtnText}>‹</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navBtn}>
              <Text style={{ color: colors.gold, fontSize: 16 }}>⤴</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        <View style={styles.bdBody}>
          <Text style={styles.bdName}>{business.name}</Text>
          <View style={styles.bdMeta}>
            <Text style={styles.bdCategory}>{business.category} · {business.city}</Text>
            <Text style={{ color: colors.gold }}>⭐ {business.rating}</Text>
          </View>

          {/* Action buttons */}
          <View style={styles.bdActions}>
            <TouchableOpacity style={styles.bdBtn}>
              <Text style={styles.bdBtnIcon}>📞</Text>
              <Text style={styles.bdBtnText}>Call</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.bdBtn}>
              <Text style={styles.bdBtnIcon}>💬</Text>
              <Text style={styles.bdBtnText}>WhatsApp</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.bdBtn}>
              <Text style={styles.bdBtnIcon}>📍</Text>
              <Text style={styles.bdBtnText}>Directions</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.bdDesc}>{business.description}</Text>

          {/* Map placeholder */}
          <View style={styles.bdMap}>
            <LinearGradient colors={['#1A2A1A', '#0F1F0F']} style={StyleSheet.absoluteFill} />
            <Text style={{ fontSize: 32, position: 'absolute', top: '40%' }}>📍</Text>
          </View>

          {/* Address */}
          <View style={styles.bdAddrRow}>
            <Text style={{ fontSize: 14, color: colors.gold }}>📍</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.bdAddrName}>{business.name}</Text>
              <Text style={styles.bdAddrText}>{business.address}</Text>
            </View>
            <TouchableOpacity><Text style={{ color: colors.gold }}>📌</Text></TouchableOpacity>
          </View>

          {/* Owner */}
          <View style={styles.bdOwner}>
            <View style={styles.bdOwnerAvatar}>
              <Text style={{ fontSize: 20 }}>👤</Text>
            </View>
            <Text style={styles.bdOwnerName}>{business.owner}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ── Saved Businesses ───────────────────────────────────────────────
export function SavedBusinessesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.sbHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.navBtnText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Saved Businesses</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.sbControls}>
          <TouchableOpacity style={styles.cityPicker}>
            <Text style={styles.cityText}>All Cities ▾</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.calBtn}><Text>📅</Text></TouchableOpacity>
        </View>
        <FlatList
          data={businesses.filter(b => b.saved)}
          keyExtractor={i => i.id}
          contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 100 }}
          renderItem={({ item }) => <SavedBizRow biz={item} navigation={navigation} />}
        />
      </SafeAreaView>
    </View>
  );
}

function SavedBizRow({ biz, navigation }) {
  return (
    <TouchableOpacity onPress={() => navigation.navigate('BusinessDetail', { business: biz })}
      activeOpacity={0.85} style={styles.sbRow}>
      <Image source={{ uri: biz.image }} style={styles.sbThumb} />
      <View style={styles.sbInfo}>
        <Text style={styles.sbName}>{biz.name}</Text>
        <Text style={styles.sbCat}>{biz.category} · {biz.city}</Text>
        <StarRating rating={biz.rating} />
      </View>
      <TouchableOpacity style={styles.sbCallBtn}>
        <Text style={styles.sbCallIcon}>📞</Text>
        <Text style={styles.sbCallText}>Call</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  topBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12,
  },
  pageTitle: { color: colors.gold, fontSize: 22, fontWeight: '700', fontStyle: 'italic' },
  topIcons: { flexDirection: 'row', gap: 4 },
  iconBtn: { padding: 8, backgroundColor: colors.bgCard, borderRadius: 10, borderWidth: 1, borderColor: colors.border },
  iconText: { fontSize: 16 },
  controls: { paddingHorizontal: 16, gap: 10, marginBottom: 8 },
  cityRow: { flexDirection: 'row', gap: 10 },
  cityPicker: {
    flex: 1, backgroundColor: colors.bgInput, borderRadius: 10,
    borderWidth: 1, borderColor: colors.border, paddingVertical: 10, paddingHorizontal: 14,
  },
  cityText: { color: colors.textPrimary, fontSize: 13 },
  calBtn: {
    backgroundColor: colors.bgInput, borderRadius: 10,
    borderWidth: 1, borderColor: colors.border, paddingVertical: 10, paddingHorizontal: 14,
  },
  filterPill: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    backgroundColor: colors.bgInput, borderWidth: 1, borderColor: colors.border,
    overflow: 'hidden', marginRight: 8,
  },
  filterPillActive: {},
  filterText: { color: colors.textSecondary, fontSize: 13, fontWeight: '500', zIndex: 1 },
  filterTextActive: { color: '#1A1208', fontWeight: '700', zIndex: 1 },
  bizCard: {
    height: 220, borderRadius: 16, overflow: 'hidden', marginBottom: 14,
    backgroundColor: colors.bgCard,
  },
  bizImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  bizGrad: { top: '40%' },
  bizShare: { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(13,11,8,0.6)', borderRadius: 20, padding: 8 },
  bizBottom: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 14 },
  bizName: { color: colors.white, fontSize: 18, fontWeight: '700', marginBottom: 4 },
  bizCategory: { color: colors.textSecondary, fontSize: 13, marginBottom: 10 },
  bizActions: { flexDirection: 'row', gap: 8 },
  bizBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(201,168,76,0.2)', borderRadius: 8, borderWidth: 1,
    borderColor: colors.borderGold, paddingVertical: 6, paddingHorizontal: 10,
  },
  bizBtnIcon: { fontSize: 12 },
  bizBtnText: { color: colors.gold, fontSize: 12, fontWeight: '600' },
  bizBtnOutline: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 8, borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)', paddingVertical: 6, paddingHorizontal: 10,
  },
  bizBtnOutlineText: { color: colors.white, fontSize: 12 },

  // Business detail
  bdHero: { height: 280 },
  bdNav: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', padding: 16 },
  navBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(13,11,8,0.7)', alignItems: 'center', justifyContent: 'center',
  },
  navBtnText: { color: colors.gold, fontSize: 26, lineHeight: 32 },
  bdBody: { padding: 20 },
  bdName: { color: colors.white, fontSize: 22, fontWeight: '700', marginBottom: 6 },
  bdMeta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  bdCategory: { color: colors.textSecondary, fontSize: 14 },
  bdActions: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  bdBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: colors.bgCard, borderRadius: 12, borderWidth: 1,
    borderColor: colors.borderGold, paddingVertical: 12,
  },
  bdBtnIcon: { fontSize: 14 },
  bdBtnText: { color: colors.gold, fontSize: 13, fontWeight: '600' },
  bdDesc: { color: colors.textSecondary, fontSize: 14, lineHeight: 22, marginBottom: 16 },
  bdMap: {
    height: 140, borderRadius: 14, overflow: 'hidden', marginBottom: 0,
    backgroundColor: colors.bgCard, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.border,
  },
  bdAddrRow: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 12,
    backgroundColor: colors.bgCard, borderRadius: 12, padding: 14,
    borderWidth: 1, borderColor: colors.border, marginTop: 12, marginBottom: 20,
  },
  bdAddrName: { color: colors.textPrimary, fontSize: 14, fontWeight: '600', marginBottom: 2 },
  bdAddrText: { color: colors.textSecondary, fontSize: 12 },
  bdOwner: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 30 },
  bdOwnerAvatar: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: colors.bgCard,
    borderWidth: 1, borderColor: colors.borderGold, alignItems: 'center', justifyContent: 'center',
  },
  bdOwnerName: { color: colors.gold, fontSize: 15, fontWeight: '600' },

  // Saved
  sbHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  sbControls: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginBottom: 12 },
  sbRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bgCard,
    borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 10, overflow: 'hidden',
  },
  sbThumb: { width: 90, height: 80 },
  sbInfo: { flex: 1, padding: 12 },
  sbName: { color: colors.textPrimary, fontSize: 14, fontWeight: '700', marginBottom: 3 },
  sbCat: { color: colors.textSecondary, fontSize: 12, marginBottom: 6 },
  sbCallBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: colors.bgInput, borderRadius: 8, borderWidth: 1,
    borderColor: colors.borderGold, paddingVertical: 6, paddingHorizontal: 10, marginRight: 12,
  },
  sbCallIcon: { fontSize: 12 },
  sbCallText: { color: colors.gold, fontSize: 12, fontWeight: '600' },
});
