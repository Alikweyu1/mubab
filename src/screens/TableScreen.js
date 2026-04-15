import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';

const TableScreen = () => (
  <ScrollView style={styles.tabContent}>
    <View style={styles.tableCard}>
      <Text style={styles.cardTitle}>🏆 League Table</Text>
      <View style={styles.tableHeader}>
        <Text style={[styles.headerCell, { flex: 0.5 }]}>#</Text>
        <Text style={[styles.headerCell, { flex: 2, textAlign: 'left' }]}>Team</Text>
        <Text style={styles.headerCell}>P</Text>
        <Text style={styles.headerCell}>W</Text>
        <Text style={styles.headerCell}>D</Text>
        <Text style={styles.headerCell}>L</Text>
        <Text style={[styles.headerCell, { fontWeight: '800' }]}>Pts</Text>
      </View>
      <View style={styles.tableRow}>
        <Text style={[styles.rowText, { flex: 0.5, color: colors.gold, fontWeight: '700' }]}>1</Text>
        <View style={{ flex: 2, flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ marginRight: 8, fontSize: 16 }}>🇰🇪</Text>
          <Text style={[styles.rowText, { textAlign: 'left', fontWeight: '600' }]}>Stokes FC</Text>
        </View>
        <Text style={styles.rowText}>3</Text>
        <Text style={styles.rowText}>2</Text>
        <Text style={styles.rowText}>1</Text>
        <Text style={styles.rowText}>0</Text>
        <Text style={[styles.rowText, { color: colors.gold, fontWeight: '800' }]}>7</Text>
      </View>
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  tabContent: { flex: 1, backgroundColor: '#0D0B08' },
  tableCard: { backgroundColor: '#1A1712', margin: 15, borderRadius: 12, padding: 15 },
  cardTitle: { color: 'white', fontSize: 16, fontWeight: '700', marginBottom: 20 },
  tableHeader: { flexDirection: 'row', paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#2A241A', marginBottom: 10 },
  headerCell: { color: '#888', fontSize: 12, fontWeight: '700', textAlign: 'center', flex: 1 },
  tableRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: '#2A241A' },
  rowText: { color: 'white', fontSize: 13, textAlign: 'center', flex: 1 },
});

export default TableScreen;