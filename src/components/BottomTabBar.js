import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { LinearGradient } from 'expo-linear-gradient';

const TABS = [
  { key: 'EventsTab', label: 'Events', icon: '🍖' },
  { key: 'CommunityTab', label: 'Community', icon: '◻' },
  { key: 'BusinessesTab', label: 'Businesses', icon: '◻' },
  { key: 'ProfileTab', label: 'Profile', icon: '◉' },
];

export default function BottomTabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(13,11,8,0)', 'rgba(13,11,8,0.98)']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}
      />
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const tab = TABS[index];
          const focused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
          };
          return (
            <TouchableOpacity key={route.key} onPress={onPress}
              activeOpacity={0.75} style={styles.tab}>
              {focused && (
                <View style={styles.activeIndicator}>
                  <LinearGradient colors={['#E8C97A', '#C9A84C']} style={styles.dot}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} />
                </View>
              )}
              {index === 0 ? (
                <Text style={[styles.icon, focused && styles.iconActive]}>🍖</Text>
              ) : index === 1 ? (
                <TabIcon name="community" focused={focused} />
              ) : index === 2 ? (
                <TabIcon name="business" focused={focused} />
              ) : (
                <TabIcon name="profile" focused={focused} />
              )}
              <Text style={[styles.label, focused && styles.labelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

function TabIcon({ name, focused }) {
  const color = focused ? colors.gold : colors.textMuted;
  if (name === 'community') return (
    <View style={{ width: 22, height: 22, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 18, height: 14, borderWidth: 2, borderColor: color, borderRadius: 3 }} />
      <View style={{ width: 0, height: 0, borderLeftWidth: 4, borderRightWidth: 4, borderTopWidth: 5, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: color, marginTop: -1 }} />
    </View>
  );
  if (name === 'business') return (
    <View style={{ width: 22, height: 22, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 18, height: 14, borderWidth: 2, borderColor: color, borderRadius: 2 }}>
        <View style={{ width: 6, height: 8, borderWidth: 1.5, borderColor: color, alignSelf: 'center', marginTop: 3, borderRadius: 1 }} />
      </View>
    </View>
  );
  return (
    <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    paddingBottom: 20,
  },
  bar: {
    flexDirection: 'row', paddingTop: 12, paddingHorizontal: 8,
    backgroundColor: 'rgba(18,15,8,0.97)',
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  tab: { flex: 1, alignItems: 'center', paddingBottom: 4, gap: 4 },
  activeIndicator: { position: 'absolute', top: -12, alignItems: 'center' },
  dot: { width: 28, height: 3, borderRadius: 2 },
  icon: { fontSize: 20 },
  iconActive: {},
  label: { color: colors.textMuted, fontSize: 10, fontWeight: '500' },
  labelActive: { color: colors.gold },
});
