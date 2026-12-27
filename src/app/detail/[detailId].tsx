import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import DetailScreen from '../../screens/DetailScreen';

export default function Detail() {
  const { detailId } = useLocalSearchParams<{ detailId: string }>();
  const router = useRouter();
  return (
    <DetailScreen
      id={detailId}
      onBack={() => router.back()}
      onEdit={() => router.push({ pathname: '/edit/[editId]', params: { editId: detailId } })}
    />
  );
}
