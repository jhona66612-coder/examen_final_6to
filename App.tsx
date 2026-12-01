import { View } from 'react-native';
import { useFonts } from 'expo-font';
import { CabeceraContacto } from './componentes/CabeceraContacto';
export default function App() {
 const [lista] = useFonts({ Lato600: require('./recursos/fuentes/Lato-SemiBold.ttf'), Lato800: require('./recursos/fuentes/Lato-ExtraBold.ttf') });
 if (!lista) return null;
 return <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}><CabeceraContacto alVolver={() => {}} /></View>;
}
