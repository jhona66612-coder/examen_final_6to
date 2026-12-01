import { Image, ImageSourcePropType, Pressable, StyleSheet } from 'react-native';
import { abrirEnlace } from '../utilidades/abrirEnlace';
type Propiedades = { nombre: string; imagen: ImageSourcePropType; enlace: string };

// Molécula: imagen original y enlace accesible.
export function BotonRedSocial({ nombre, imagen, enlace }: Propiedades) {
  return <Pressable onPress={() => void abrirEnlace(enlace)} hitSlop={6}
    accessibilityRole="link" accessibilityLabel={'Abrir ' + nombre}
    style={({ pressed }) => [estilos.boton, pressed && { opacity: 0.6 }]}>
    <Image source={imagen} style={estilos.imagen} resizeMode="contain" />
  </Pressable>;
}
const estilos = StyleSheet.create({
  boton: { width: 32, height: 32 },
  imagen: { width: 32, height: 32 },
});
