import {
  collection,
  getDocsFromServer,
  doc,
  getDocFromServer,
  addDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../data/data.js";

const productsCollection = collection(db, "products");

// FromServer: si Firestore no responde lanza error (500) en vez de devolver la caché vacía
export const obtenerProductos = async () => {
  const snapshot = await getDocsFromServer(productsCollection);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const obtenerPorId = async (id) => {
  const snapshot = await getDocFromServer(doc(db, "products", id));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
};

export const crearProducto = async (producto) => {
  const docRef = await addDoc(productsCollection, producto);
  return { id: docRef.id, ...producto };
};

export const eliminarProducto = async (id) => {
  await deleteDoc(doc(db, "products", id));
};
