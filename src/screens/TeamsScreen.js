import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

const TeamsScreen = () => (
  <ScrollView style={styles.tabContent} contentContainerStyle={{ padding: 15 }}>
    <Text style={styles.sectionTitle}>🛡️ Teams</Text>
    {[
      { name: 'Stokes FC', league: 'UK Friendlies League', color: '#1a6b3d', flag: '🇰🇪', pts: 7 },
      { name: 'Manchester Bay', league: 'UK Friendlies League', color: '#2b5a9e', flag: '🌊', pts: 4 },
    ].map((team, index) => (
      <View key={index} style={[styles.teamListCard, { borderLeftColor: team.color }]}>
        <View style={[styles.teamIconBox, { backgroundColor: team.color + '22' }]}>
           <Text style={{ fontSize: 20 }}>{team.flag}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.teamListName}>{team.name}</Text>
          <Text style={styles.teamListLeague}>{team.league}</Text>
        </View>
        <View style={styles.pointsBadge}>
          <Text style={styles.pointsText}>{team.pts}</Text>
          <Text style={styles.pointsSub}>pts</Text>
        </View>
      </View>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  tabContent: { flex: 1, backgroundColor: '#0D0B08' },
  sectionTitle: { color: colors.gold, fontSize: 14, fontWeight: '700', marginVertical: 15 },
  teamListCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1A1712', padding: 15, borderRadius: 12, marginBottom: 12, borderLeftWidth: 4 },
  teamIconBox: { width: 50, height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  teamListName: { color: 'white', fontSize: 15, fontWeight: '700' },
  teamListLeague: { color: '#888', fontSize: 11 },
  pointsBadge: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#2A241A', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  pointsText: { color: colors.gold, fontSize: 14, fontWeight: '800' },
  pointsSub: { color: '#888', fontSize: 9, textTransform: 'uppercase' },
});

export default TeamsScreen;