import { Alert, Linking } from 'react-native';

// Informa si el dispositivo no puede abrir el enlace (por ejemplo, llamadas en PC).
export async function abrirEnlace(direccion: string) {
  try {
    await Linking.openURL(direccion);
  } catch {
    Alert.alert('No se pudo abrir', 'Intenta abrir este enlace en tu dispositivo: ' + direccion);
  }
}
