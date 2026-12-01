import { Pressable, StyleSheet, View } from 'react-native';
import { Icono, NombreIcono } from './Icono';
import { Texto } from './Texto';
type Propiedades = { icono: NombreIcono; texto: string; alPresionar?: () => void };

// Molécula: icono más texto. El horario es informativo; dirección y teléfono son enlaces.
export function FilaContacto({ icono, texto, alPresionar }: Propiedades) {
  const contenido = <><Icono nombre={icono} /><Texto style={estilos.texto}>{texto}</Texto></>;
  return alPresionar
    ? <Pressable onPress={alPresionar} accessibilityRole="link"
        accessibilityLabel={texto} style={estilos.fila}>{contenido}</Pressable>
    : <View style={estilos.fila}>{contenido}</View>;
}
const estilos = StyleSheet.create({
  fila: { height: 56, flexDirection: 'row', alignItems: 'center', gap: 15 },
  texto: { flexShrink: 1, lineHeight: 24 },
});
