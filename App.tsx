import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { PaginaContacto } from './paginas/PaginaContacto';
import { Texto } from './componentes/Texto';

export default function App() {
  const [aviso, establecerAviso] = useState(false);
  const [fuentesCargadas, error] = useFonts({
    Lato600: require('./recursos/fuentes/Lato-SemiBold.ttf'),
    Lato800: require('./recursos/fuentes/Lato-ExtraBold.ttf'),
  });
  if (error) return <View style={estilos.carga}><Texto>No se pudieron cargar las fuentes.</Texto></View>;
  if (!fuentesCargadas) return <View style={estilos.carga}><ActivityIndicator /></View>;
  return <View style={estilos.aplicacion}>
    <StatusBar hidden />
    <PaginaContacto alVolver={() => establecerAviso(true)} />
    {aviso && <View style={estilos.aviso} accessibilityLiveRegion="polite">
      <Texto onPress={() => establecerAviso(false)} style={estilos.mensaje}>
        Esta es la única pantalla. Toca para cerrar.
      </Texto>
    </View>}
  </View>;
}
const estilos = StyleSheet.create({
  aplicacion: { flex: 1, backgroundColor: '#FFFFFF' },
  carga: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  aviso: { position: 'absolute', bottom: 24, alignSelf: 'center',
    maxWidth: 350, padding: 16, backgroundColor: '#F3E8FF', borderRadius: 8 },
  mensaje: { fontSize: 16, lineHeight: 22 },
});
