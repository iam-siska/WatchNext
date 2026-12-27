import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Chip from '../components/Chip';
import Poster from '../components/Poster';
import WatchCard from '../components/WatchCard';
import { DURATIONS, Duration } from '../data/types';
import { useWatchlist } from '../data/store';
import { common } from '../styles/common';
import { colors, heroGradient, radius, spacing, type } from '../styles/tokens';

interface Props {
  onOpen: (id: string) => void;
  onAdd: () => void;
}

export default function HomeScreen({ onOpen, onAdd }: Props) {
  const { items, toggleWatched } = useWatchlist();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<'queue' | 'history'>('queue');
  const [dur, setDur] = useState<Duration | null>(null);

  const isQueue = tab === 'queue';
  const list = items.filter((i) => i.watched === !isQueue && (!dur || i.duration === dur));
  const pick = isQueue ? list[0] : undefined;
  const rest = pick ? list.slice(1) : list;

  const header = (
    <View>
      <View style={styles.top}>
        <View>
          <Text style={common.meta}>WATCHNEXT</Text>
          <Text style={[common.h1, styles.headline]}>{isQueue ? 'Lanjut Nonton Apa?' : 'Sudah kamu tonton'}</Text>
          <Text style={common.meta}>Selamat malam, Watcher. Waktunya bersantai.</Text>
        </View>
      </View>

      <View style={[common.chipRow, styles.chips]}>
        {DURATIONS.map((d) => (
          <Chip key={d.id} label={d.label} selected={dur === d.id} onPress={() => setDur(dur === d.id ? null : d.id)} />
        ))}
      </View>

      {pick && (
        <Pressable onPress={() => onOpen(pick.id)} accessibilityRole="button">
          <View style={styles.hero}>
            <Poster item={pick} fallbackColors={heroGradient} dim style={StyleSheet.absoluteFill} />
            <Text style={styles.heroLabel}>Pilihan untuk malam ini</Text>
            <View>
              <Text style={styles.heroTitle}>{pick.title}</Text>
              <Text style={styles.heroMeta}>{pick.kind}, {pick.mood}, {pick.platform}</Text>
            </View>
            <View style={[common.buttonAccent, styles.heroBtn]}>
              <Text style={common.buttonAccentText}>Mulai nonton</Text>
            </View>
          </View>
        </Pressable>
      )}

      <View style={styles.sectionRow}>
        <Text style={common.sectionTitle}>{isQueue ? 'Antrean' : 'Riwayat'}</Text>
        <Text style={common.accentLabel}>{list.length} judul</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={common.screen} edges={['top']}>
      <FlatList
        data={rest}
        keyExtractor={(i) => i.id}
        ListHeaderComponent={header}
        ListEmptyComponent={
          !pick ? <Text style={[common.meta, styles.empty]}>Belum ada judul di sini. Ketuk + untuk menambah tontonan.</Text> : undefined
        }
        renderItem={({ item }) => (
          <WatchCard item={item} onPress={() => onOpen(item.id)} onToggle={() => toggleWatched(item.id)} />
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        contentContainerStyle={[styles.listContent, { paddingBottom: 120 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      />

      <View style={[styles.nav, { bottom: spacing.md + insets.bottom }]}>
        <NavBtn icon="home" label="Antrean" active={isQueue} onPress={() => setTab('queue')} />
        <Pressable onPress={onAdd} accessibilityLabel="Tambah tontonan" style={styles.plus}>
          <Ionicons name="add" size={28} color={colors.white} />
        </Pressable>
        <NavBtn icon="time" label="Riwayat" active={!isQueue} onPress={() => setTab('history')} />
      </View>
    </SafeAreaView>
  );
}

function NavBtn({ icon, label, active, onPress }: { icon: 'home' | 'time'; label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityLabel={label} style={[styles.navBtn, active && { backgroundColor: colors.white }]}>
      <Ionicons name={icon} size={22} color={active ? colors.ink : colors.white} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  listContent: { paddingHorizontal: spacing.xl },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: spacing.md },
  headline: { marginTop: spacing.xs },
  chips: { marginTop: spacing.xl },
  hero: { height: 176, borderRadius: radius.xl, padding: spacing.xl, marginTop: 18, justifyContent: 'space-between', overflow: 'hidden' },
  heroLabel: { color: colors.white, fontSize: type.small, fontWeight: '700' },
  heroTitle: { color: colors.white, fontSize: type.h2, fontWeight: '800' },
  heroMeta: { color: colors.white, fontSize: type.small, marginTop: 2 },
  heroBtn: { alignSelf: 'flex-start', backgroundColor: '#EEEAFF' },
  heroBtnText: { color: colors.accentText },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: spacing.xl, marginBottom: 10 },
  empty: { textAlign: 'center', marginTop: spacing.xxl },
  nav: { position: 'absolute', left: spacing.xl, right: spacing.xl, height: 68, borderRadius: 34, backgroundColor: colors.ink, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', elevation: 8 },
  navBtn: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  plus: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
});
