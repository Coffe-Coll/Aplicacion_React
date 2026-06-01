/*Actividad 2: Crea tu primer componente personalizado*/

/*2-*/

/*function Saludo() {
  return <h2>¡Bienvenido al mundo de React!</h2>;
}

export default Saludo;*/

/*Actividad 3: Añadir Props (datos personalizados)*/

/*1- (final) */

function Saludo(props) {
  return <h2>Hola {props.nombre}, ¡bienvenido a React!</h2>;
}
export default Saludo;

