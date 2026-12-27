import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Poster from '../components/Poster';
import { DURATIONS } from '../data/types';
import { useWatchlist } from '../data/store';
import { common } from '../styles/common';
import { colors, radius, spacing, type } from '../styles/tokens';

interface Props {
  id: string;
  onBack: () => void;
  onEdit: () => void;
}

export default function DetailScreen({ id, onBack, onEdit }: Props) {
  const { items, toggleWatched, remove } = useWatchlist();
  const insets = useSafeAreaInsets();
  const item = items.find((i) => i.id === id);
  if (!item) return null;

  const dur = DURATIONS.find((d) => d.id === item.duration)?.label ?? '';

  const confirmDelete = () =>
    Alert.alert('Hapus judul?', `${item.title} akan dihapus dari daftar.`, [
      { text: 'Batal', style: 'cancel' },
      { text: 'Hapus', style: 'destructive', onPress: () => { onBack(); remove(item.id); } },
    ]);

  return (
    <View style={common.screen}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing.xxl + insets.bottom }}>
        <View style={styles.hero}>
          <Poster item={item} dim style={StyleSheet.absoluteFill} />
          <SafeAreaView edges={['top']} style={styles.heroBar}>
            <Pressable onPress={onBack} accessibilityLabel="Kembali" style={styles.round}>
              <Ionicons name="chevron-back" size={22} color={colors.white} />
            </Pressable>
            <View style={styles.heroActions}>
              <Pressable onPress={onEdit} accessibilityLabel="Edit judul" style={styles.round}>
                <Ionicons name="pencil" size={20} color={colors.white} />
              </Pressable>
              <Pressable onPress={confirmDelete} accessibilityLabel="Hapus judul" style={styles.round}>
                <Ionicons name="trash-outline" size={20} color={colors.white} />
              </Pressable>
            </View>
          </SafeAreaView>
          <View style={styles.heroText}>
            <View style={styles.kind}><Text style={styles.kindText}>{item.kind}</Text></View>
            <Text style={styles.title}>{item.title}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.stats}>
            <Stat label="Durasi" value={dur} />
            <Stat label="Suasana" value={item.mood} />
            <Stat label="Platform" value={item.platform} />
          </View>

          {!!item.synopsis && <Text style={common.body}>{item.synopsis}</Text>}
          {!!item.note && (
            <View style={[common.card, styles.note]}>
              <Text style={common.meta}>Catatan pribadi</Text>
              <Text style={[common.body, styles.noteText]}>{item.note}</Text>
            </View>
          )}

          <Pressable onPress={() => toggleWatched(item.id)} style={common.buttonPrimary} accessibilityRole="button">
            <Text style={common.buttonPrimaryText}>{item.watched ? 'Kembalikan ke antrean' : 'Tandai sudah ditonton'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={[common.card, styles.stat]}>
      <Text style={common.meta}>{label}</Text>
      <Text style={[common.itemTitle, styles.statValue]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { height: 380, borderBottomLeftRadius: 36, borderBottomRightRadius: 36, justifyContent: 'space-between', overflow: 'hidden' },
  heroBar: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  heroActions: { flexDirection: 'row', gap: spacing.sm },
  round: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.overlay, alignItems: 'center', justifyContent: 'center' },
  heroText: { padding: spacing.xxl },
  kind: { alignSelf: 'flex-start', backgroundColor: colors.white, borderRadius: radius.pill, paddingHorizontal: spacing.md, paddingVertical: 6 },
  kindText: { color: colors.ink, fontWeight: '700', fontSize: type.caption },
  title: { color: colors.white, fontSize: type.display, fontWeight: '800', marginTop: spacing.md, lineHeight: 38 },
  content: { padding: spacing.xl, gap: spacing.lg },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, padding: spacing.md },
  statValue: { fontSize: type.body, marginTop: 2 },
  note: { padding: 14 },
  noteText: { marginTop: spacing.xs },
});