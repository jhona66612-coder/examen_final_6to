import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
type Propiedades = { cabecera: ReactNode; ilustracion: ReactNode; informacion: ReactNode };

// Plantilla: lienzo base 390 × 844. En pantallas estrechas escala uniformemente;
// en pantallas bajas permite desplazarse y en escritorio se centra.
export function PlantillaContacto({ cabecera, ilustracion, informacion }: Propiedades) {
  const { width } = useWindowDimensions();
  const escala = Math.min(width / 390, 1);
  return <ScrollView style={estilos.fondo} contentContainerStyle={estilos.contenedor}>
    <View style={{ width: 390 * escala, height: 844 * escala }}>
      <View style={[estilos.lienzo, { transform: [{ scale: escala }] }]}>
        {cabecera}
        {ilustracion}
        {informacion}
      </View>
    </View>
  </ScrollView>;
}
const estilos = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: '#FFFFFF' },
  contenedor: { alignItems: 'center', flexGrow: 1 },
  lienzo: { width: 390, height: 844, backgroundColor: '#FFFFFF',
    transformOrigin: 'top left' },
});
