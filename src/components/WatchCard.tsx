import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DURATIONS, WatchItem } from '../data/types';
import { common } from '../styles/common';
import Poster from './Poster';
import { colors, radius, spacing } from '../styles/tokens';

interface Props {
  item: WatchItem;
  onPress: () => void;
  onToggle: () => void;
}

export default function WatchCard({ item, onPress, onToggle }: Props) {
  const dur = DURATIONS.find((d) => d.id === item.duration)?.label;
  return (
    <Pressable onPress={onPress} style={[common.card, styles.card]} accessibilityRole="button">
      <Poster item={item} style={styles.poster} />
      <View style={styles.body}>
        <Text style={common.itemTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={common.meta}>{item.kind}, {dur}</Text>
        <View style={common.tag}><Text style={common.tagText}>{item.mood}</Text></View>
      </View>
      <Pressable
        onPress={onToggle}
        hitSlop={8}
        accessibilityLabel={item.watched ? 'Tandai belum ditonton' : 'Tandai sudah ditonton'}
        style={common.iconButton}
      >
        <Ionicons
          name={item.watched ? 'checkmark-circle' : 'ellipse-outline'}
          size={28}
          color={item.watched ? colors.accent : colors.ink}
        />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 10 },
  poster: { width: 64, height: 80, borderRadius: radius.sm },
  body: { flex: 1, gap: spacing.xs },
});
