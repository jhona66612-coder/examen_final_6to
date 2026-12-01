import Svg, { Path } from 'react-native-svg';
export type NombreIcono = 'ubicacion' | 'horario' | 'telefono' | 'volver';
type Propiedades = { nombre: NombreIcono; color?: string; tamano?: number };

// Átomo: pictogramas vectoriales; no depende de fuentes del sistema.
export function Icono({ nombre, color = '#F56606', tamano = 24 }: Propiedades) {
  const trazados: Record<NombreIcono, string> = {
    ubicacion: 'M12 3a7 7 0 0 0-7 7c0 5 7 11 7 11s7-6 7-11a7 7 0 0 0-7-7zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6z',
    horario: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v4.6l3.2 1.9-1 1.7-4.2-2.5V7z',
    telefono: 'M6.6 10.8a15.4 15.4 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.5 0 .9.4.9.9v3.4c0 .5-.4.9-.9.9C10.6 20.8 3.2 13.4 3.2 4c0-.5.4-.9.9-.9h3.5c.5 0 .9.4.9.9 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1z',
    volver: 'M14.5 5 7.5 12l7 7 1.4-1.4-5.6-5.6 5.6-5.6z',
  };
  return <Svg width={tamano} height={tamano} viewBox="0 0 24 24" accessible={false}>
    <Path d={trazados[nombre]} fill={color} fillRule="evenodd" />
  </Svg>;
}
