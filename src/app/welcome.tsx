import { useRouter } from 'expo-router';
import React from 'react';
import { markWelcomeSeen } from '../data/onboarding';
import WelcomeScreen from '../screens/WelcomeScreen';

export default function Welcome() {
  const router = useRouter();

  const start = async () => {
    await markWelcomeSeen();
    router.replace('/'); // langsung ke beranda, dan tidak bisa kembali ke halaman ini
  };

  return <WelcomeScreen onStart={start} />;
}