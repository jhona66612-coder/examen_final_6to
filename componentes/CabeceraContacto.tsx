import { StyleSheet, View } from 'react-native';
import { BotonVolver } from './BotonVolver';
import { Texto } from './Texto';

// Organismo: primera entrega. Coordenadas del encabezado de Figma.
export function CabeceraContacto({ alVolver }: { alVolver: () => void }) {
  return <View style={estilos.cabecera}>
    <View style={estilos.volver}><BotonVolver alVolver={alVolver} /></View>
    <Texto accessibilityRole="header" style={estilos.titulo}>Contact Us</Texto>
  </View>;
}
const estilos = StyleSheet.create({
  cabecera: { height: 104, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  volver: { position: 'absolute', left: 24, top: 64 },
  titulo: { position: 'absolute', left: 67, top: 64, width: 241,
    height: 24, textAlign: 'center', fontFamily: 'Lato800' },
});
