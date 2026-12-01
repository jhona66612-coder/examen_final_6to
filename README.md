# examen_final_6to

Pantalla **Contact Us** desarrollada con React Native, Expo SDK 58 y TypeScript.
Reproduce las capturas y medidas compartidas: lienzo blanco de 390 × 844, imagen
de 360 × 360 en (15, 104), Lato 600/800 e imágenes originales incluidas localmente.

## Ejecutar

Requisitos: Node.js 22.13 o posterior compatible con Expo 58, npm y Git.

```bash
git clone https://github.com/jhona66612-coder/examen_final_6to.git
cd examen_final_6to
npm ci
npm start
```

Escanear el QR con una versión de Expo Go compatible con SDK 58. Para navegador:

```bash
npm run web
```

## Carpetas y Atomic Design

```text
componentes/                 Todos los componentes, sin subcarpetas por nivel
  Texto.tsx                 Átomo: texto con fuente Lato
  Icono.tsx                 Átomo: pictogramas vectoriales
  IlustracionContacto.tsx    Átomo: imagen original
  BotonVolver.tsx            Molécula: icono y acción
  FilaContacto.tsx           Molécula: icono y dato de contacto
  BotonRedSocial.tsx         Molécula: imagen y enlace
  RedesSociales.tsx          Organismo: conjunto de redes
  CabeceraContacto.tsx       Organismo: primera entrega
  InformacionContacto.tsx    Organismo: segunda entrega
  PlantillaContacto.tsx      Plantilla: distribución de la pantalla
paginas/
  PaginaContacto.tsx         Página: tercera entrega
recursos/
  imagenes/                 Las cuatro imágenes adjuntas originales
  fuentes/                  Lato 600, Lato 800 y licencia OFL
utilidades/
  abrirEnlace.ts             Apertura de enlaces con manejo de errores
App.tsx                     Carga de fuentes y punto de composición
index.ts                    Registro de la aplicación
```

Atomic Design describe la composición y responsabilidad de cada pieza; no exige
separar físicamente átomos, moléculas y organismos. Por eso todos viven juntos en
`componentes`, como solicita la consigna. Los nombres del código son españoles;
los textos de la pantalla permanecen en inglés para respetar la referencia.

## Entregas en Git

La rama `desarrollo-contacto` conserva los commits separados de la cabecera,
la información de contacto y la página. `main` contiene el resultado completo.

```bash
git switch -c mejora-contacto
# Editar el archivo necesario en el editor.
git diff
npm run verificar
npm run lint
git add componentes/InformacionContacto.tsx
git commit -m "feat: actualizar informacion de contacto"
git push -u origin mejora-contacto
```

## Comprobaciones

```bash
npm run verificar
npm run lint
npm run exportar:web
```

Se verificaron TypeScript, ESLint, exportación web, carga de las cuatro imágenes
y las dos fuentes, posiciones en 390 × 844, adaptación a 320 px y aviso de volver.
No se ejecutó un emulador Android/iOS. Los enlaces externos no se activaron para
evitar iniciar llamadas o abandonar la revisión.

## Comportamiento y alcance

- Dirección: abre la búsqueda de Connaught Place en Google Maps.
- Teléfono: solicita abrir el marcador del dispositivo.
- Horario: información estática.
- Redes: páginas oficiales genéricas porque no se proporcionaron perfiles.
- Volver: callback reutilizable; en esta aplicación de una sola pantalla muestra
  un aviso que se puede cerrar. No inventa una pantalla previa.
- Anchos menores de 390: escala uniforme; alturas menores: desplazamiento vertical.

El archivo Figma no pudo leerse mediante el conector. La implementación se basó
en las capturas, medidas y recursos proporcionados; los pictogramas se recrearon
como SVG y las posiciones sin medición explícita se aproximaron visualmente.
La imagen original adjunta es JPG aunque la captura de Figma nombra un PNG.

## Referencias

- Diseño: https://www.figma.com/design/pPbnuDEFinBBbOrZvoT2xu/?node-id=0-1
- Expo: https://docs.expo.dev/versions/v58.0.0/
- Creación de proyecto: https://docs.expo.dev/more/create-expo/
- Fuentes Lato: https://github.com/google/fonts/tree/main/ofl/lato

La licencia de las fuentes está en `recursos/fuentes/OFL.txt`. Las imágenes
corresponden a los recursos suministrados para este ejercicio.
