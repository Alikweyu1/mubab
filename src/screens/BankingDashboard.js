import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, FlatList, Dimensions, Platform, StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons, Entypo } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// 1. Data Definitions for Fintech UIs
const ACCOUNTS = [
  { id: '1', type: 'Current', mask: 'xxxxxxxx678', balance: 'KSh 12,340.50' },
  { id: '2', type: 'Savings', mask: 'xxxxxxxx912', balance: 'KSh 250,900.00' },
  { id: '3', type: 'Credit Card', mask: 'xxxx5511', balance: '$ 1,200.00' },
];

const QUICK_ACTIONS = [
  { id: '1', title: 'Funds Transfer', icon: 'sync' },
  { id: '2', title: 'Withdraw Money', icon: 'cash-register' },
  { id: '3', title: 'Bill Payments', icon: 'qrcode-scan' },
  { id: '4', title: 'Buy Airtime', icon: 'phone-sync' },
  { id: '5', title: 'Budgets', icon: 'finance' },
  { id: '6', title: 'Merchant payment', icon: 'account-cash' },
  { id: '7', title: 'Gamificatio', icon: 'target' }, // Matching typo from image
];
const CARD_WIDTH = width * 0.85; // Card takes 85% of screen width
const SPACING = 12; // Gap between cards
const SNAP_INTERVAL = CARD_WIDTH + (SPACING * 2);
// Main Component
export default function BankingDashboard() {
  const [activeTab, setActiveTab] = useState('Services');
  const [activeAccountIndex, setActiveAccountIndex] = useState(0);

  // Fintech Specific: Handle snap effect for accounts
  const handleAccountScroll = (event) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = event.nativeEvent.contentOffset.x / slideSize;
    setActiveAccountIndex(Math.round(index));
  };

  return (
    <View style={styles.container}>
      {/* Background Gradient & Light Wash (Matches image) */}
      <LinearGradient colors={['#249b57', '#1a6b3d']} style={StyleSheet.absoluteFill} />
      <View style={styles.backgroundWash} />

      <SafeAreaView style={{ flex: 1 }} edges={['top', 'left', 'right']}>
        {/* === SECTION 1: HEADER === */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <View style={styles.logoBox}>
              <Entypo name="arrow-long-up" size={16} color="white" />
              <View style={styles.logoDot} />
            </View>
            <View>
              <Text style={styles.logoTitle}>L'Archer</Text>
              <Text style={styles.logoSub}>BANQUE</Text>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity><Ionicons name="notifications" size={24} color="white" /></TouchableOpacity>
            <Image 
              source={{ uri: 'https://via.placeholder.com/100' }} 
              style={styles.avatar} 
            />
          </View>
        </View>

        {/* === SECTION 2: ACCOUNTS SCROLLABLE (WALLETS) === */}
        <View style={styles.accountsWrapper}>
          <Text style={styles.sectionLabel}>My Accounts</Text>
          <ScrollView
            horizontal
            pagingEnabled
            snapToInterval={SNAP_INTERVAL}
            decelerationRate="fast"
            showsHorizontalScrollIndicator={false}
            onScroll={handleAccountScroll}
            scrollEventThrottle={16}
            style={styles.accountScroll}
            contentContainerStyle={styles.accountContent}
          >
            {ACCOUNTS.map((acc, index) => (
              <View key={acc.id} style={styles.accountCard}>
                <Text style={styles.cardType}>{acc.type} Account - {acc.mask}</Text>
                <View style={styles.cardActions}>
                  <OutlineButton title="View Balance" icon="eye-outline" />
                  <OutlineButton title="Mini Statement" icon="file-document-outline" />
                </View>
              </View>
            ))}
          </ScrollView>
          <View style={styles.dotsRow}>
            {ACCOUNTS.map((_, i) => (
              <View key={i} style={[styles.dot, activeAccountIndex === i && styles.dotActive]} />
            ))}
          </View>
        </View>

        {/* === SECTION 3: TABS === */}
        <View style={styles.tabSection}>
          <Text style={styles.greeting}>Hello Alex, what would you like to do?</Text>
          <View style={styles.tabs}>
            <TabItem title="Services" active={activeTab === 'Services'} onPress={() => setActiveTab('Services')} />
            <TabItem title="Other products" active={activeTab === 'Other products'} onPress={() => setActiveTab('Other products')} />
          </View>
        </View>

        {/* === SECTION 4: ACTION GRID === */}
        <ScrollView style={styles.gridWrapper} contentContainerStyle={styles.gridContent}>
          {/* Top Row: Promo & My Accounts */}
          <View style={styles.topActions}>
            {/* Promo Card (Matches image) */}
            <TouchableOpacity style={styles.promoCard}>
                <Image source={{uri: 'https://i.ibb.co/wJdMMR7/service-week.png'}} style={styles.promoImage} resizeMode='contain' />
            </TouchableOpacity>
            
            {/* Secondary Actions */}
            <View style={styles.doubleActions}>
              <SideCard title="My Accounts" icon="bank" />
              <SideCard title="My Cards" icon="card-bulleted-outline" />
            </View>
          </View>

          {/* Grid Actions (Matches image 2-column grid) */}
          <View style={styles.mainGrid}>
            {QUICK_ACTIONS.map(item => (
              <GridCard key={item.id} title={item.title} icon={item.icon} />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// === Sub-components (Reusable UI) ===

// 1. Account Card Button
const OutlineButton = ({ title, icon }) => (
  <TouchableOpacity style={styles.outlineBtn}>
    <MaterialCommunityIcons name={icon} size={14} color="#1a6b3d" style={{marginRight: 6}} />
    <Text style={styles.outlineBtnText}>{title}</Text>
  </TouchableOpacity>
);

// 2. Tab Switch
const TabItem = ({ title, active, onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.tabItem}>
    <Text style={[styles.tabText, active && styles.tabTextActive]}>{title}</Text>
    {active && <View style={styles.tabIndicator} />}
  </TouchableOpacity>
);

// 3. Smaller Actions (next to promo)
const SideCard = ({title, icon}) => (
    <TouchableOpacity style={styles.sideCard}>
        <View style={styles.sideIconBox}>
          <MaterialCommunityIcons name={icon} size={24} color="#1a6b3d" />
        </View>
        <Text style={styles.sideCardText}>{title}</Text>
    </TouchableOpacity>
)

// 4. Main 2-column Grid Action
const GridCard = ({ title, icon }) => (
  <TouchableOpacity style={styles.gridCard}>
    <View style={styles.gridIconBox}>
      <MaterialCommunityIcons name={icon} size={24} color="#1a6b3d" />
    </View>
    <Text style={styles.gridCardText}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  // Fintech Specific: Light wash overlay for depth
  backgroundWash: { ...StyleSheet.absoluteFillObject, backgroundColor: 'white', opacity: 0.1 },
  
  // SECTION 1: Header
  header: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
    paddingHorizontal: 20, paddingVertical: 15 
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoBox: {
    width: 32, height: 32, borderRadius: 16, borderTopLeftRadius: 0,
    backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center'
  },
  logoTitle: { color: 'white', fontSize: 16, fontWeight: '700', letterSpacing: 0.5 },
  logoSub: { color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: '600', marginTop: -2 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  avatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: '#fff' },

  // SECTION 2: Accounts (Wallets)
  accountsWrapper: { marginTop: 10 },
  sectionLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 13, paddingHorizontal: 20, marginBottom: 15 },
  accountScroll: { width: width },
  accountContent: { 
    paddingHorizontal: (width - CARD_WIDTH) / 2 - SPACING, }, // Gives gaps at ends
  accountCard: {
    width: CARD_WIDTH, // Fits page Snap logic
    backgroundColor: 'white', borderRadius: 15, padding: 20,
    marginHorizontal: SPACING,
    //height: 150,
    ...Platform.select({ // Dynamic shadow based on Fintech OS
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 5 },
      android: { elevation: 5 },
    }),
  },
  cardType: { color: '#333', fontSize: 14, fontWeight: '500', marginBottom: 20 },
  cardActions: { flexDirection: 'row', gap: 12 },
  outlineBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    flex: 1, height: 36, borderRadius: 18,
    borderWidth: 1, borderColor: '#1a6b3d'
  },
  outlineBtnText: { color: '#1a6b3d', fontSize: 12, fontWeight: '600' },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 15, marginBottom: 20 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.4)' },
  dotActive: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'white' },

  // SECTION 3: Tab Section
  tabSection: { paddingHorizontal: 20 },
  greeting: { color: 'white', fontSize: 16, fontWeight: '600', marginBottom: 20 },
  tabs: { flexDirection: 'row', gap: 30, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.2)' },
  tabItem: { paddingBottom: 12 },
  tabText: { color: 'rgba(255,255,255,0.6)', fontSize: 14, fontWeight: '600' },
  tabTextActive: { color: 'white' },
  tabIndicator: { 
    height: 3, backgroundColor: 'white', borderRadius: 1.5,
    position: 'absolute', bottom: -2, left: 0, right: 0 
  },

  // SECTION 4: Grid Wrapper (Now a vertical scroll)
  gridWrapper: { flex: 1 }, // Scrollable area below tabs
  gridContent: { padding: 20, paddingBottom: 40 }, // Extra padding bottom for fintech accessibility

  // Row 1 Logic (Matches image layout structure)
  topActions: { flexDirection: 'row', gap: 15, marginBottom: 15 },
  promoCard: { 
    flex: 1.2, height: 160, backgroundColor: 'white', 
    borderRadius: 15, overflow: 'hidden' 
  },
  promoImage: { width: '100%', height: '100%' },
  doubleActions: { flex: 1, gap: 15 },
  sideCard: {
      flexDirection: 'row', alignItems: 'center', gap: 12,
      backgroundColor: 'white', borderRadius: 12, padding: 12, height: 72.5,
  },
  sideIconBox: {
      width: 44, height: 44, borderRadius: 10, backgroundColor: '#E0F2F1', // Light Mint
      alignItems: 'center', justifyContent: 'center',
  },
  sideCardText: { color: '#333', fontSize: 12, fontWeight: '600', flex: 1},

  // Main 2-column Grid (Matches image)
  mainGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 15 },
  gridCard: {
    width: (width - 55) / 2, // 2-column calculation (adjusted for gap and padding)
    backgroundColor: 'white', borderRadius: 12, padding: 15,
    minHeight: 80,
    // Dynamic small shadow
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2 },
      android: { elevation: 2 },
    }),
  },
  gridIconBox: {
    width: 44, height: 44, borderRadius: 10, backgroundColor: '#E0F2F1',
    alignItems: 'center', justifyContent: 'center', marginBottom: 10
  },
  gridCardText: { color: '#333', fontSize: 12, fontWeight: '600', lineHeight: 16 },
});