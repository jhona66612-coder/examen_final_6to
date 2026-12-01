import { CabeceraContacto } from '../componentes/CabeceraContacto';
import { IlustracionContacto } from '../componentes/IlustracionContacto';
import { InformacionContacto } from '../componentes/InformacionContacto';
import { PlantillaContacto } from '../componentes/PlantillaContacto';

// Página: tercera entrega. Compone los organismos dentro de la plantilla.
export function PaginaContacto({ alVolver }: { alVolver: () => void }) {
  return <PlantillaContacto
    cabecera={<CabeceraContacto alVolver={alVolver} />}
    ilustracion={<IlustracionContacto />}
    informacion={<InformacionContacto />}
  />;
}
