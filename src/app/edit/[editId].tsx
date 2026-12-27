import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import AddScreen from '../../screens/AddScreen';

export default function Edit() {
  const { editId } = useLocalSearchParams<{ editId: string }>();
  const router = useRouter();
  return <AddScreen id={editId} onClose={() => router.back()} />;
}