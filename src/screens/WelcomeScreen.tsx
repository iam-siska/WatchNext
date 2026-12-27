import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { common } from '../styles/common';
import { cardShadow, colors, radius, spacing, type } from '../styles/tokens';

interface Props {
  onStart: () => void;
}

// ====== UBAH WARNA LINGKARAN BESAR DI SINI ======
const circleGradient = ['#DCD4FF', '#DCD4FF'] as const;
const circleIconColor = colors.accentText;
// =================================================

// ====== TIGA FOTO POSTER (ganti .jpg kalau fotomu .png) ======
const POSTER_1 = require('../../assets/images/poster-1.jpg'); // untuk label Film
const POSTER_2 = require('../../assets/images/poster-2.jpg'); // untuk label Serial
const POSTER_3 = require('../../assets/images/poster-3.jpg'); // untuk label Waktu luang
// ============================================================

const background = [colors.bg, colors.accentSoft] as const;

export default function WelcomeScreen({ onStart }: Props) {
  return (
    <LinearGradient colors={background} style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Logo */}
          <View style={styles.logoRow}>
            <View style={styles.logoIcon}>
              <Ionicons name="film" size={20} color={circleIconColor} />
            </View>
            <Text style={styles.logoText}>WATCHNEXT</Text>
          </View>

          {/* Ilustrasi */}
          <View style={styles.illustration}>
            <View style={styles.circleWrap}>
              <LinearGradient
                colors={circleGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.circle}
              >
                <Ionicons name="film" size={92} color={circleIconColor} />
              </LinearGradient>

              <Badge source={POSTER_1} label="Film" style={styles.badgeTopLeft} />
              <Badge source={POSTER_2} label="Serial" style={styles.badgeRight} />
              <Badge source={POSTER_3} label="Waktu luang" style={styles.badgeBottom} />
            </View>
          </View>

          {/* Teks */}
          <View style={styles.texts}>
            <Text style={styles.title}>Selamat datang</Text>
            <Text style={[common.body, styles.sub]}>
              Catat film dan serial yang ingin kamu tonton, lalu pilih yang pas dengan waktu luangmu.
            </Text>
          </View>

          {/* Tombol */}
          <View style={styles.bottom}>
            <Pressable onPress={onStart} style={[common.buttonPrimary, styles.btn]} accessibilityRole="button">
              <Text style={[common.buttonPrimaryText, styles.btnText]}>Mulai</Text>
            </Pressable>
            <Text style={[common.meta, styles.note]}>@watchnext</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// Label melayang: foto poster kecil di kiri, tulisan di kanan.
function Badge({
  source,
  label,
  style,
}: {
  source: ImageSourcePropType;
  label: string;
  style: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.badge, style]}>
      <Image source={source} style={styles.badgePoster} resizeMode="cover" />
      <Text style={styles.badgeText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flexGrow: 1, paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.xl },

  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: circleGradient[0], alignItems: 'center', justifyContent: 'center' },
  logoText: { fontSize: type.bodyL, fontWeight: '800', color: colors.ink },

  illustration: { flex: 1, minHeight: 300, alignItems: 'center', justifyContent: 'center' },
  circleWrap: { width: 280, height: 280, alignItems: 'center', justifyContent: 'center' },
  circle: { width: 220, height: 220, borderRadius: 110, alignItems: 'center', justifyContent: 'center' },

  // Label melayang
  badge: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    padding: 6,
    paddingRight: 16,
    ...cardShadow,
},

  badgePoster: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.accentSoft },
  badgeText: { fontSize: type.small, fontWeight: '700', color: colors.ink },
  badgeTopLeft: { top: 14, left: -4 },
  badgeRight: { top: 116, right: -12 },
  badgeBottom: { bottom: 6, left: 30 },

  texts: { alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xxl },
  title: { fontSize: type.display, fontWeight: '800', color: colors.ink, textAlign: 'center' },
  sub: { textAlign: 'center' },

  bottom: { alignItems: 'center', gap: spacing.lg },
  btn: { width: '100%', backgroundColor: '#B8ACF7', borderWidth: 1.5, borderColor: '#A798F2' },
  btnText: { color: colors.ink },
  note: { textAlign: 'center' },
});