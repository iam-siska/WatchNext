import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { WatchItem } from '../data/types';
import { posterDim } from '../styles/tokens';

type GradientColors = readonly [string, string, ...string[]];

interface Props {
  item: Pick<WatchItem, 'poster' | 'colors'>;
  style?: StyleProp<ViewStyle>;
  fallbackColors?: GradientColors; // warna gradien kalau belum ada foto
  dim?: boolean; // gelapkan foto agar teks di atasnya terbaca
}

// Menampilkan foto poster, atau gradien warna kalau user belum memilih foto.
export default function Poster({ item, style, fallbackColors, dim = false }: Props) {
  return (
    <View style={[styles.box, style]}>
      {item.poster ? (
        <>
          <Image source={{ uri: item.poster }} style={StyleSheet.absoluteFill} resizeMode="cover" />
          {dim && <LinearGradient colors={posterDim} style={StyleSheet.absoluteFill} />}
        </>
      ) : (
        <LinearGradient
          colors={fallbackColors ?? item.colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { overflow: 'hidden' },
});
