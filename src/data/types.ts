export type Kind = 'Film' | 'Serial';
export type Duration = 'short' | 'medium' | 'marathon';

export interface WatchItem {
  id: string;
  title: string;
  kind: Kind;
  duration: Duration;
  mood: string;
  platform: string;
  note: string;
  synopsis: string;
  watched: boolean;
  colors: [string, string];
  poster?: string; // alamat file foto poster pilihan user (opsional)
}

export type NewWatchItem = Omit<WatchItem, 'id' | 'watched' | 'colors'>;

export const KINDS: Kind[] = ['Film', 'Serial'];
export const DURATIONS: { id: Duration; label: string }[] = [
  { id: 'short', label: '< 90 mnt' },
  { id: 'medium', label: '2 jam' },
  { id: 'marathon', label: 'Maraton' },
];
export const MOODS = ['Santai', 'Tegang', 'Haru', 'Lucu'];
export const PLATFORMS = ['Netflix', 'Disney+', 'Prime', 'Lainnya'];
