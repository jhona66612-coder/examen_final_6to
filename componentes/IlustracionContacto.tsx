import { Image, StyleSheet } from 'react-native';

// Átomo: imagen original de 360 × 360, colocada en x=15, y=104.
export function IlustracionContacto() {
  return <Image source={require('../recursos/imagenes/atencion-cliente.jpg')}
    accessibilityLabel="Asesor de atención al cliente con audífonos frente a una computadora"
    resizeMode="cover" style={estilos.imagen} />;
}
const estilos = StyleSheet.create({
  imagen: { width: 360, height: 360, marginHorizontal: 15 },
});
