function Menu() {
  return <h1>Menu</h1>;
}
function loader() {
  return fetch("/api/menu");
}
export default Menu;
