import { Redirect, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { hasSeenWelcome } from '../data/onboarding';
import HomeScreen from '../screens/HomeScreen';

export default function Index() {
  const router = useRouter();
  const [seen, setSeen] = useState<boolean | null>(null);

  useEffect(() => {
    hasSeenWelcome().then(setSeen);
  }, []);

  if (seen === null) return null;
  if (!seen) return <Redirect href="/welcome" />;

  return (
    <HomeScreen
      onOpen={(id) => router.push({ pathname: '/detail/[detailId]', params: { detailId: id } })}
      onAdd={() => router.push('/add')}
    />
  );
}