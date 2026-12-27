import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Chip from '../components/Chip';
import { DURATIONS, Duration, KINDS, Kind, MOODS, PLATFORMS } from '../data/types';
import { useWatchlist } from '../data/store';
import { deletePoster, pickPoster } from '../data/poster';
import { common } from '../styles/common';
import { colors, spacing, type } from '../styles/tokens';

interface Props {
  id?: string; // diisi = mode edit, kosong = mode tambah
  onClose: () => void;
}

export default function AddScreen({ id, onClose }: Props) {
  const { items, add, update } = useWatchlist();
  const insets = useSafeAreaInsets();
  const editing = id ? items.find((i) => i.id === id) : undefined;
  const originalPoster = editing?.poster;

  const [title, setTitle] = useState(editing?.title ?? '');
  const [kind, setKind] = useState<Kind>(editing?.kind ?? 'Film');
  const [duration, setDuration] = useState<Duration>(editing?.duration ?? 'medium');
  const [mood, setMood] = useState(editing?.mood ?? MOODS[0]);
  const [platform, setPlatform] = useState(editing?.platform ?? PLATFORMS[0]);
  const [synopsis, setSynopsis] = useState(editing?.synopsis ?? '');
  const [note, setNote] = useState(editing?.note ?? '');
  const [poster, setPoster] = useState<string | undefined>(originalPoster);
  const [error, setError] = useState('');
  const [posterError, setPosterError] = useState('');

  // Foto yang baru dipilih tapi belum disimpan boleh dibuang; foto lama jangan.
  const dropTemp = (uri?: string) => {
    if (uri && uri !== originalPoster) deletePoster(uri);
  };

  const choosePoster = async () => {
    try {
      const uri = await pickPoster();
      if (uri) {
        dropTemp(poster);
        setPoster(uri);
        setPosterError('');
      }
    } catch {
      setPosterError('Galeri tidak bisa dibuka. Coba lagi.');
    }
  };

  const removePoster = () => {
    dropTemp(poster);
    setPoster(undefined);
  };

  const cancel = () => {
    dropTemp(poster);
    onClose();
  };

  const save = () => {
    if (!title.trim()) {
      setError('Isi judul dulu sebelum menyimpan.');
      return;
    }
    const data = {
      title: title.trim(),
      kind,
      duration,
      mood,
      platform,
      synopsis: synopsis.trim(),
      note: note.trim(),
      poster,
    };
    if (editing) {
      if (originalPoster && poster !== originalPoster) deletePoster(originalPoster);
      update(editing.id, data);
    } else {
      add(data);
    }
    onClose();
  };

  return (
    <SafeAreaView style={common.screen} edges={['top']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.bar}>
          <Pressable onPress={cancel} accessibilityLabel="Tutup" style={common.iconButton}>
            <Ionicons name="close" size={24} color={colors.ink} />
          </Pressable>
          <Text style={common.h2}>{editing ? 'Edit tontonan' : 'Tambah tontonan'}</Text>
        </View>

        <ScrollView
          contentContainerStyle={[styles.form, { paddingBottom: spacing.xxl + insets.bottom }]}
          keyboardShouldPersistTaps="handled"
        >
          <Field label="Poster (opsional)">
            <View style={styles.posterRow}>
              <Pressable
                onPress={choosePoster}
                accessibilityRole="button"
                accessibilityLabel={poster ? 'Ganti foto poster' : 'Pilih foto poster'}
                style={[common.card, styles.posterBox]}
              >
                {poster ? (
                  <Image source={{ uri: poster }} style={styles.posterImage} resizeMode="cover" />
                ) : (
                  <View style={styles.posterEmpty}>
                    <Ionicons name="image-outline" size={28} color={colors.muted} />
                    <Text style={common.meta}>Pilih foto</Text>
                  </View>
                )}
              </Pressable>
              {!!poster && (
                <Pressable onPress={removePoster} style={styles.posterRemove} accessibilityRole="button">
                  <Text style={common.accentLabel}>Hapus foto</Text>
                </Pressable>
              )}
            </View>
            {!!posterError && <Text style={styles.error}>{posterError}</Text>}
          </Field>

          <Field label="Judul">
            <TextInput
              value={title}
              onChangeText={(t) => { setTitle(t); setError(''); }}
              placeholder="Ketik judul film atau serial"
              placeholderTextColor={colors.muted}
              style={common.input}
            />
            {!!error && <Text style={styles.error}>{error}</Text>}
          </Field>

          <Field label="Jenis">
            <View style={common.chipRow}>
              {KINDS.map((k) => <Chip key={k} label={k} selected={kind === k} onPress={() => setKind(k)} />)}
            </View>
          </Field>
          <Field label="Durasi">
            <View style={common.chipRow}>
              {DURATIONS.map((d) => <Chip key={d.id} label={d.label} selected={duration === d.id} onPress={() => setDuration(d.id)} />)}
            </View>
          </Field>
          <Field label="Suasana">
            <View style={common.chipRow}>
              {MOODS.map((m) => <Chip key={m} label={m} selected={mood === m} onPress={() => setMood(m)} />)}
            </View>
          </Field>
          <Field label="Platform">
            <View style={common.chipRow}>
              {PLATFORMS.map((p) => <Chip key={p} label={p} selected={platform === p} onPress={() => setPlatform(p)} />)}
            </View>
          </Field>

          <Field label="Sinopsis (opsional)">
            <TextInput
              value={synopsis}
              onChangeText={setSynopsis}
              placeholder="Cerita singkat filmnya"
              placeholderTextColor={colors.muted}
              multiline
              style={[common.input, styles.multiline]}
            />
          </Field>
          <Field label="Catatan (opsional)">
            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="Misalnya: tonton bareng teman"
              placeholderTextColor={colors.muted}
              style={common.input}
            />
          </Field>

          <Pressable onPress={save} style={common.buttonPrimary} accessibilityRole="button">
            <Text style={common.buttonPrimaryText}>{editing ? 'Simpan perubahan' : 'Simpan ke daftar'}</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View>
      <Text style={[common.label, styles.label]}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, paddingTop: spacing.sm },
  form: { padding: spacing.xl, gap: spacing.xl },
  label: { marginBottom: spacing.sm },
  posterRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  posterBox: { width: 120, height: 150, overflow: 'hidden' },
  posterImage: { width: '100%', height: '100%' },
  posterEmpty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
  posterRemove: { minHeight: 44, justifyContent: 'center' },
  multiline: { height: undefined, minHeight: 104, paddingTop: spacing.md, paddingBottom: spacing.md, textAlignVertical: 'top' },
  error: { color: colors.danger, fontSize: type.small, marginTop: 6 },
});