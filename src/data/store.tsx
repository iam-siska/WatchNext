import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { posterPalette } from '../styles/tokens';
import { deletePoster } from './poster';
import { NewWatchItem, WatchItem } from './types';

const KEY = 'watchnext:items';

const SEED: WatchItem[] = [];

interface Store {
  items: WatchItem[];
  add: (data: NewWatchItem) => void;
  update: (id: string, data: NewWatchItem) => void;
  toggleWatched: (id: string) => void;
  remove: (id: string) => void;
}

const Ctx = createContext<Store | null>(null);

export function WatchlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WatchItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        setItems(raw ? JSON.parse(raw) : SEED);
      } catch {
        setItems(SEED);
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(items)).catch(() => {});
  }, [items, loaded]);

  const value = useMemo<Store>(
    () => ({
      items,
      add: (data) =>
        setItems((prev) => [
          { ...data, id: Date.now().toString(), watched: false, colors: posterPalette[prev.length % posterPalette.length] },
          ...prev,
        ]),
      update: (id, data) =>
        setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...data } : i))),
      toggleWatched: (id) =>
        setItems((prev) => prev.map((i) => (i.id === id ? { ...i, watched: !i.watched } : i))),
      remove: (id) => {
        deletePoster(items.find((i) => i.id === id)?.poster);
        setItems((prev) => prev.filter((i) => i.id !== id));
      },
    }),
    [items]
  );

  if (!loaded) return null;
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useWatchlist(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useWatchlist harus dipakai di dalam WatchlistProvider');
  return ctx;
}
