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
    marca: "Backus",
    stock: 0,
    oferta: true,
    rating: 4.8,
    imagen: cristal,
  },
  {
    id: 2,
    nombre: "Pilsen Callao",
    precio: 92.5,
    descripcion: "Caja de 24 botellas",
    categoria: "Cervezas",
    marca: "Backus",
    stock: 18,
    oferta: false,
    rating: 4.8,
    imagen: pilsen,
  },
  {
    id: 3,
    nombre: "Coca Cola",
    precio: 45,
    descripcion: "Pack de 12 botellas",
    categoria: "Gaseosas",
    marca: "Coca-Cola",
    stock: 40,
    oferta: true,
    rating: 4.8,
    imagen: cocaCola,
  },
  {
    id: 4,
    nombre: "Inca Kola",
    precio: 48.9,
    descripcion: "Pack de 12 botellas",
    categoria: "Gaseosas",
    marca: "Coca-Cola",
    stock: 25,
    oferta: false,
    rating: 4.5,
    imagen: incaKola,
  },
];

export default productos;