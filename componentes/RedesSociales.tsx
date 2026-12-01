import { StyleSheet, View } from 'react-native';
import { BotonRedSocial } from './BotonRedSocial';

// Organismo auxiliar. El diseño no proporciona perfiles: se enlazan las páginas oficiales.
export function RedesSociales() {
  return <View style={estilos.redes}>
    <BotonRedSocial nombre="Twitter" imagen={require('../recursos/imagenes/twitter.png')}
      enlace="https://twitter.com/" />
    <BotonRedSocial nombre="Facebook" imagen={require('../recursos/imagenes/facebook.png')}
      enlace="https://www.facebook.com/" />
    <BotonRedSocial nombre="Instagram" imagen={require('../recursos/imagenes/instagram.png')}
      enlace="https://www.instagram.com/" />
  </View>;
}
const estilos = StyleSheet.create({
  redes: { flexDirection: 'row', gap: 37, marginLeft: 111, marginTop: 25 },
});
