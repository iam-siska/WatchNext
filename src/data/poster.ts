import { File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';

const PREFIX = 'poster-';

// Buka galeri, lalu salin foto yang dipilih ke penyimpanan aplikasi
// supaya tetap ada walaupun cache HP dibersihkan.
export async function pickPoster(): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [4, 5],
    quality: 0.7,
  });
  if (result.canceled) return null;

  const uri = result.assets[0].uri;
  try {
    const ext = uri.split('?')[0].split('.').pop() || 'jpg';
    const dest = new File(Paths.document, `${PREFIX}${Date.now()}.${ext}`);
    new File(uri).copy(dest);
    return dest.uri;
  } catch {
    return uri; // kalau gagal disalin, pakai foto aslinya
  }
}

// Hapus file foto yang dibuat aplikasi ini saja.
export function deletePoster(uri?: string) {
  if (!uri || !uri.includes(PREFIX)) return;
  try {
    new File(uri).delete();
  } catch {
    // file sudah tidak ada, abaikan
  }
}
