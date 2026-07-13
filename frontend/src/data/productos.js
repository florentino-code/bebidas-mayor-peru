import cristal from "../assets/images/cristal.png";
import pilsen from "../assets/images/pilsen.jpeg";
import cocaCola from "../assets/images/coca-cola.png";
import incaKola from "../assets/images/inka-kola.png";

const productos = [
  {
    id: 1,
    nombre: "Cerveza Cristal",
    precio: 89.9,
    descripcion: "Caja de 24 botellas",
    categoria: "Cervezas",
    imagen: cristal,
  },
  {
    id: 2,
    nombre: "Pilsen Callao",
    precio: 92.5,
    descripcion: "Caja de 24 botellas",
    categoria: "Cervezas",
    imagen: pilsen,
  },
  {
    id: 3,
    nombre: "Coca Cola",
    precio: 45,
    descripcion: "Pack de 12 botellas",
    categoria: "Gaseosas",
    imagen: cocaCola,
  },
  {
    id: 4,
    nombre: "Inca Kola",
    precio: 48.9,
    descripcion: "Pack de 12 botellas",
    categoria: "Gaseosas",
    imagen: incaKola,
  },
];

export default productos;