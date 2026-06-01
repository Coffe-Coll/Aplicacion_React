Parte 1: Investigación (Teoría): 

1. ¿Qué es React?

R/: React es una biblioteca de JavaScript creada para construir interfaces de usuario interactivas. Permite crear páginas web usando componentes reutilizables y actualiza la interfaz de manera eficiente.

2. ¿Por qué usar React?

R/: Permite crear aplicaciones rápidas y dinámicas.
Usa componentes reutilizables.
Facilita el mantenimiento del código.
Tiene una gran comunidad y muchas herramientas disponibles.
Actualiza solo las partes necesarias de la pantalla.

3. ¿Qué necesito saber antes?

R/: Antes de aprender React es recomendable conocer:

HTML
CSS
JavaScript básico e intermedio
Variables, funciones y objetos
Manejo básico de terminal/comandos
Conceptos básicos de programación

Parte 4: Investigación Guiada:

Busca en internet, responde y busca un código de ejemplo:

1. ¿Qué es JSX?

R/: JSX (JavaScript XML) es una sintaxis que permite escribir código parecido a HTML dentro de JavaScript. React usa JSX para crear interfaces de forma más sencilla.

Ejemplo: 

const titulo = <h1>Hola Mundo</h1>;

2. ¿Qué es un componente funcional?

R/: Es una función de JavaScript que retorna elementos de interfaz. Son la forma moderna y sencilla de crear componentes en React.

Ejemplo: 

function Boton() {
  return <button>Click aquí</button>;
}

3. ¿Qué son los props en React?

R/: Los props son propiedades que permiten enviar información de un componente padre a un componente hijo.

Ejemplo: 

<Saludo nombre="Juan" />

Aquí "Juan" se envía como prop.

4. ¿Cómo se actualiza la pantalla automáticamente al cambiar datos?

R/: React utiliza un sistema llamado Virtual DOM. Cuando cambian los datos, React detecta el cambio y actualiza únicamente las partes necesarias de la interfaz automáticamente.

5. ¿Qué hace el useState?

R/: useState permite guardar y modificar datos dentro de un componente.

Ejemplo: 

const [contador, setContador] = useState(0);

contador → valor actual
setContador → función para cambiarlo

