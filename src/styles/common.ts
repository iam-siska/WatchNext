import { StyleSheet } from 'react-native';
import { cardShadow, colors, radius, spacing, touch, type } from './tokens';

// Style yang dipakai bersama oleh semua halaman.
export const common = StyleSheet.create({
  // Layout
  screen: { flex: 1, backgroundColor: colors.bg },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },

  // Teks
  h1: { fontSize: type.h1, fontWeight: '800', lineHeight: 35, color: colors.ink },
  h2: { fontSize: type.h2, fontWeight: '800', color: colors.ink },
  sectionTitle: { fontSize: type.section, fontWeight: '800', color: colors.ink },
  itemTitle: { fontSize: type.bodyL, fontWeight: '700', color: colors.ink },
  label: { fontSize: type.small, fontWeight: '600', color: colors.muted },
  meta: { fontSize: type.small, color: colors.muted, lineHeight: 30},
  body: { fontSize: type.body, lineHeight: 23, color: colors.body },
  accentLabel: { fontSize: type.small, fontWeight: '600', color: colors.accentText },

  // Komponen
  card: { backgroundColor: colors.card, borderRadius: radius.lg, ...cardShadow },
  tag: { alignSelf: 'flex-start', backgroundColor: colors.accentSoft, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: spacing.xs },
  tagText: { fontSize: type.caption, fontWeight: '600', color: colors.accentText },
  input: { height: 52, borderRadius: radius.md, backgroundColor: colors.card, paddingHorizontal: spacing.lg, fontSize: type.body, color: colors.ink, ...cardShadow },
  iconButton: { width: touch, height: touch, alignItems: 'center', justifyContent: 'center' },

  // Tombol
  buttonPrimary: { height: 56, borderRadius: radius.xl, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  buttonPrimaryText: { fontSize: type.bodyL, fontWeight: '700', color: colors.white },
  buttonAccent: { height: touch, paddingHorizontal: spacing.xl, borderRadius: radius.pill, backgroundColor: colors.lime, justifyContent: 'center' },
  buttonAccentText: { fontSize: type.body, fontWeight: '700', color: colors.ink },
});
