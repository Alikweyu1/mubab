import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput } from 'react-native';
import { colors } from '../theme/colors';
import { LinearGradient } from 'expo-linear-gradient';

// ── Gold Button ────────────────────────────────────────────────────
export function GoldButton({ title, onPress, style, textStyle }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={[styles.goldBtnWrap, style]}>
      <LinearGradient
        colors={['#E8C97A', '#C9A84C', '#9A7A2E']}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
        style={styles.goldBtn}
      >
        <Text style={[styles.goldBtnText, textStyle]}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

// ── Outline Button ─────────────────────────────────────────────────
export function OutlineButton({ title, onPress, style, icon }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}
      style={[styles.outlineBtn, style]}>
      {icon && <Text style={styles.outlineBtnIcon}>{icon}</Text>}
      <Text style={styles.outlineBtnText}>{title}</Text>
    </TouchableOpacity>
  );
}

// ── Text Input ─────────────────────────────────────────────────────
export function GoldInput({ placeholder, value, onChangeText, secureTextEntry, style }) {
  return (
    <View style={[styles.inputWrap, style]}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        style={styles.input}
      />
      {secureTextEntry && <Text style={styles.eyeIcon}>👁</Text>}
    </View>
  );
}

// ── Avatar ─────────────────────────────────────────────────────────
export function Avatar({ uri, size = 40, style }) {
  return (
    <Image
      source={{ uri }}
      style={[{ width: size, height: size, borderRadius: size / 2, borderWidth: 1.5, borderColor: colors.borderGold }, style]}
    />
  );
}

// ── Gold Divider ───────────────────────────────────────────────────
export function GoldDivider({ text }) {
  return (
    <View style={styles.dividerRow}>
      <View style={styles.dividerLine} />
      {text && <Text style={styles.dividerText}>{text}</Text>}
      <View style={styles.dividerLine} />
    </View>
  );
}

// ── Star Rating ────────────────────────────────────────────────────
export function StarRating({ rating, size = 12 }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <Text key={i} style={{ fontSize: size, color: i <= Math.floor(rating) ? colors.gold : colors.textMuted }}>★</Text>
      ))}
    </View>
  );
}

// ── Badge ─────────────────────────────────────────────────────────
export function Badge({ label, type = 'default' }) {
  const bgMap = {
    approved: colors.approved,
    pending: colors.pending,
    rejected: colors.rejected,
    default: colors.border,
  };
  return (
    <View style={[styles.badge, { backgroundColor: bgMap[type] }]}>
      <Text style={styles.badgeText}>{label}</Text>
    </View>
  );
}

// ── Card Container ────────────────────────────────────────────────
export function Card({ children, style, onPress }) {
  const Wrap = onPress ? TouchableOpacity : View;
  return (
    <Wrap onPress={onPress} activeOpacity={0.85}
      style={[styles.card, style]}>
      {children}
    </Wrap>
  );
}

// ── Header ────────────────────────────────────────────────────────
export function Header({ title, onBack, rightIcon, onRightPress }) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <TouchableOpacity onPress={onBack} style={styles.headerBtn}>
          <Text style={styles.headerBtnText}>‹</Text>
        </TouchableOpacity>
      ) : <View style={styles.headerBtn} />}
      <Text style={styles.headerTitle}>{title}</Text>
      {rightIcon ? (
        <TouchableOpacity onPress={onRightPress} style={styles.headerBtn}>
          <Text style={{ color: colors.gold, fontSize: 18 }}>{rightIcon}</Text>
        </TouchableOpacity>
      ) : <View style={styles.headerBtn} />}
    </View>
  );
}

// ── Tab Selector ──────────────────────────────────────────────────
export function TabSelector({ tabs, selected, onSelect }) {
  return (
    <View style={styles.tabSelector}>
      {tabs.map(tab => (
        <TouchableOpacity key={tab} onPress={() => onSelect(tab)}
          style={[styles.tabSelectorItem, selected === tab && styles.tabSelectorActive]}>
          {selected === tab ? (
            <LinearGradient colors={['#E8C97A', '#C9A84C']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill} />
          ) : null}
          <Text style={[styles.tabSelectorText, selected === tab && styles.tabSelectorTextActive]}>{tab}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ── Pill Tag ──────────────────────────────────────────────────────
export function PillTag({ label, active, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}
      style={[styles.pill, active && styles.pillActive]}>
      {active && (
        <LinearGradient colors={['#E8C97A', '#C9A84C']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill} />
      )}
      <Text style={[styles.pillText, active && styles.pillTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  goldBtnWrap: { borderRadius: 12, overflow: 'hidden' },
  goldBtn: { paddingVertical: 16, alignItems: 'center', justifyContent: 'center' },
  goldBtnText: { color: '#1A1208', fontSize: 16, fontWeight: '700', letterSpacing: 0.5 },
  outlineBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.border, borderRadius: 12,
    paddingVertical: 14, paddingHorizontal: 20, backgroundColor: colors.bgInput, gap: 8,
  },
  outlineBtnIcon: { fontSize: 16 },
  outlineBtnText: { color: colors.textPrimary, fontSize: 14, fontWeight: '500' },
  inputWrap: {
    backgroundColor: colors.bgInput, borderRadius: 12, borderWidth: 1,
    borderColor: colors.border, flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16,
  },
  input: { flex: 1, color: colors.textPrimary, fontSize: 15, paddingVertical: 16 },
  eyeIcon: { fontSize: 16, color: colors.textMuted },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20, gap: 12 },
  dividerLine: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: { color: colors.textMuted, fontSize: 13 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: '700' },
  card: {
    backgroundColor: colors.bgCard, borderRadius: 16,
    borderWidth: 1, borderColor: colors.border, overflow: 'hidden',
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  headerBtn: { width: 40, alignItems: 'center' },
  headerBtnText: { color: colors.gold, fontSize: 28, lineHeight: 32 },
  headerTitle: { color: colors.gold, fontSize: 18, fontWeight: '700', fontStyle: 'italic' },
  tabSelector: {
    flexDirection: 'row', backgroundColor: colors.bgInput, borderRadius: 10,
    borderWidth: 1, borderColor: colors.border, overflow: 'hidden',
  },
  tabSelectorItem: {
    flex: 1, paddingVertical: 10, alignItems: 'center',
    justifyContent: 'center', overflow: 'hidden',
  },
  tabSelectorActive: {},
  tabSelectorText: { color: colors.textSecondary, fontSize: 14, fontWeight: '600', zIndex: 1 },
  tabSelectorTextActive: { color: '#1A1208', zIndex: 1 },
  pill: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    backgroundColor: colors.bgInput, borderWidth: 1, borderColor: colors.border,
    overflow: 'hidden', marginRight: 8,
  },
  pillActive: {},
  pillText: { color: colors.textSecondary, fontSize: 13, fontWeight: '500', zIndex: 1 },
  pillTextActive: { color: '#1A1208', fontWeight: '700', zIndex: 1 },
});
