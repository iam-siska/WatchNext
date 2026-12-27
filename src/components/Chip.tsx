import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, touch, type } from '../styles/tokens';

interface Props {
  label: string;
  selected?: boolean;
  onPress: () => void;
}

export default function Chip({ label, selected = false, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[styles.chip, selected && styles.selected]}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { minHeight: touch, paddingHorizontal: 18, borderRadius: radius.pill, backgroundColor: colors.card, justifyContent: 'center' },
  selected: { backgroundColor: colors.ink },
  text: { fontSize: type.small, fontWeight: '600', color: colors.ink },
  textSelected: { color: colors.white },
});
