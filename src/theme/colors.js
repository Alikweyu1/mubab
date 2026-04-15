export const colors = {
  bg: '#0D0B08',
  bgCard: '#1A1610',
  bgInput: '#211D14',
  bgTab: '#120F08',
  gold: '#C9A84C',
  goldLight: '#E8C97A',
  goldDark: '#9A7A2E',
  goldMuted: 'rgba(201,168,76,0.15)',
  white: '#FFFFFF',
  textPrimary: '#F0E6CC',
  textSecondary: '#A0916E',
  textMuted: '#6B5E42',
  border: '#2A2318',
  borderGold: 'rgba(201,168,76,0.3)',
  success: '#4CAF50',
  warning: '#FF9800',
  danger: '#F44336',
  approved: '#2E7D32',
  pending: '#5C4A0A',
  rejected: '#7D2B2B',
};

export const fonts = {
  title: { fontFamily: 'serif', fontWeight: '700' },
  heading: { fontFamily: 'serif', fontWeight: '600' },
  body: { fontFamily: 'System', fontWeight: '400' },
  bold: { fontFamily: 'System', fontWeight: '700' },
};

export const shadows = {
  gold: {
    shadowColor: colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  dark: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  tabContent: { flex: 1, backgroundColor: '#0D0B08' },
  sectionTitle: { color: colors.gold, fontSize: 14, fontWeight: '700', marginVertical: 15 },
  // Cards
  liveCard: { borderRadius: 15, padding: 20, alignItems: 'center', marginBottom: 20 },
  tableCard: { backgroundColor: '#1A1712', margin: 15, borderRadius: 12, padding: 15 },
  scorerCard: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1A1712', 
    padding: 15, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#2A241A' 
  },
  teamListCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1A1712',
    padding: 15, borderRadius: 12, marginBottom: 10, borderWidth: 1, gap: 15
  },
  // Text & UI
  liveText: { color: 'white', fontSize: 10, fontWeight: '800' },
  scoreText: { color: 'white', fontSize: 28, fontWeight: '800' },
  rowText: { color: 'white', fontSize: 13, textAlign: 'center' },
  headerCell: { color: '#888', fontSize: 11, fontWeight: '700', textAlign: 'center' },
};
