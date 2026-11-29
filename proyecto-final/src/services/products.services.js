import {
  obtenerProductos,
  obtenerPorId,
  crearProducto,
  eliminarProducto,
} from "../models/products.models.js";

export const getAllProductsService = async () => {
  return await obtenerProductos();
};

export const getProductByIdService = async (id) => {
  return await obtenerPorId(id);
};

export const createProductService = async ({ title, price, category }) => {
  return await crearProducto({ title, price, category });
};

export const deleteProductService = async (id) => {
  const product = await obtenerPorId(id);
  if (!product) return null;
  await eliminarProducto(id);
  return product;
};
