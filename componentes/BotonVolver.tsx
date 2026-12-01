import { Pressable, StyleSheet } from 'react-native';
import { Icono } from './Icono';

// Molécula: botón con área táctil ampliada, sin agrandar el dibujo.
export function BotonVolver({ alVolver }: { alVolver: () => void }) {
  return <Pressable onPress={alVolver} hitSlop={12}
    accessibilityRole="button" accessibilityLabel="Volver"
    style={({ pressed }) => [estilos.boton, pressed && { opacity: 0.6 }]}>
    <Icono nombre="volver" color="#FFFFFF" tamano={20} />
  </Pressable>;
}
const estilos = StyleSheet.create({
  boton: { width: 20, height: 20, backgroundColor: '#AD6CF5' },
});
