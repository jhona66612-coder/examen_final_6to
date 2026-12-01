import { StyleSheet, View } from 'react-native';
import { FilaContacto } from './FilaContacto';
import { RedesSociales } from './RedesSociales';
import { abrirEnlace } from '../utilidades/abrirEnlace';

// Organismo: segunda entrega. Los textos conservan el idioma del diseño.
export function InformacionContacto() {
  return <View>
    <View style={estilos.datos}>
      <FilaContacto icono="ubicacion" texto="Connaught Place, Delhi, 110001"
        alPresionar={() => void abrirEnlace('https://www.google.com/maps/search/?api=1&query=Connaught%20Place%2C%20Delhi%2C%20110001')} />
      <FilaContacto icono="horario" texto="08-00 to 22-00 ,  All days of week" />
      <FilaContacto icono="telefono" texto="1800-420-8400"
        alPresionar={() => void abrirEnlace('tel:18004208400')} />
    </View>
    <RedesSociales />
  </View>;
}
const estilos = StyleSheet.create({
  datos: { marginHorizontal: 16 },
});
