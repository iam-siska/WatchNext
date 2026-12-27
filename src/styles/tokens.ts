// Token desain: ubah di sini, semua halaman ikut berubah.
export const colors = {
  bg: '#F5F3FA',
  ink: '#14121F',
  body: '#3A3650',
  muted: '#5E5A72',
  accent: '#6C4DFF',
  accentSoft: '#ECE8FF',
  accentText: '#4A32C9',
  lime: '#C6F36B',
  card: '#FFFFFF',
  white: '#FFFFFF',
  danger: '#B3261E',
  overlay: 'rgba(20,18,31,0.45)',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24 };

export const radius = { sm: 16, md: 18, lg: 22, xl: 28, pill: 99 };

export const type = { caption: 12, small: 13, body: 15, bodyL: 16, section: 18, h2: 24, h1: 30, display: 34 };

export const touch = 44; // ukuran minimum area ketuk

export const heroGradient = ['#6C4DFF', '#B14DFF', '#FF6AA2'] as const;

// Lapisan gelap di atas foto poster supaya teks putih tetap terbaca.
export const posterDim = ['rgba(20,18,31,0.35)', 'rgba(20,18,31,0.8)'] as const;

export const posterPalette: [string, string][] = [
  ['#6C4DFF', '#FF6AA2'],
  ['#2B6CB0', '#14121F'],
  ['#E0B84C', '#C0407A'],
  ['#0E9F8E', '#2B3A8C'],
];

export const cardShadow = {
  shadowColor: '#281E5A',
  shadowOpacity: 0.08,
  shadowRadius: 14,
  shadowOffset: { width: 0, height: 6 },
  elevation: 3,
};
