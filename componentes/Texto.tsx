import { Text, TextProps, StyleSheet } from 'react-native';

// Átomo: tipografía compartida por títulos y datos.
export function Texto({ style, ...propiedades }: TextProps) {
  return <Text {...propiedades} style={[estilos.texto, style]} />;
}
const estilos = StyleSheet.create({
  texto: { fontFamily: 'Lato600', fontSize: 20, lineHeight: 20, color: '#000000' },
});
