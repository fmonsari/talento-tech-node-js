import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  deleteProductService,
} from "../services/products.services.js";

export async function getAllProducts(req, res) {
  try {
    const products = await getAllProductsService();
    res.status(200).json({ message: "Productos encontrados", data: products });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo obtener los productos" });
  }
}

export async function getProductById(req, res) {
  const { id } = req.params;
  try {
    const product = await getProductByIdService(id);
    if (!product) {
      return res.status(404).json({ error: `No existe un producto con id ${id}` });
    }
    res.status(200).json({ message: "Producto encontrado", data: product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo obtener el producto" });
  }
}

export async function createProduct(req, res) {
  const { title, price, category } = req.body ?? {};

  const errores = [];
  if (typeof title !== "string" || !title.trim()) errores.push("title (texto)");
  if (typeof price !== "number" || price < 0) errores.push("price (número mayor o igual a 0)");
  if (typeof category !== "string" || !category.trim()) errores.push("category (texto)");

  if (errores.length > 0) {
    return res.status(400).json({ error: "Datos inválidos o faltantes", campos: errores });
  }

  try {
    const product = await createProductService({ title: title.trim(), price, category: category.trim() });
    res.status(201).json({ message: "Producto creado", data: product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo crear el producto" });
  }
}

export async function deleteProduct(req, res) {
  const { id } = req.params;
  try {
    const product = await deleteProductService(id);
    if (!product) {
      return res.status(404).json({ error: `No existe un producto con id ${id}` });
    }
    res.status(200).json({ message: "Producto eliminado", data: product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo eliminar el producto" });
  }
}
