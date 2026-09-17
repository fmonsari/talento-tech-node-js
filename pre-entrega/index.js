console.log("Proyecto iniciado");

const args = process.argv.slice(2);

const method = args[0];
const endpoint = args[1];
const title = args[2];
const price = args[3];
const category = args[4];

console.log(`Método detectado: ${method}`);
console.log(`Endpoint detectado: ${endpoint}`);
console.log(`Title detectado: ${title}`);
console.log(`Price detectado: ${price}`);
console.log(`Category detectado: ${category}`);

async function getAllProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    console.table(data);
  } catch (error) {
    console.error("Error al obtener los productos:", error.message);
  }
}

async function getProductById(id) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!data) {
      console.log("Producto no encontrado");
      return;
    }

    console.log(data);
  } catch (error) {
    console.error("Error al obtener el producto:", error.message);
  }
}

async function createProduct(title, price, category) {
  try {
    const response = await fetch("https://fakestoreapi.com/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        price: Number(price),
        category,
      }),
    });
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error al crear el producto:", error.message);
  }
}

async function deleteProduct(id) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "DELETE",
    });
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error al eliminar el producto:", error.message);
  }
}

if (method === "GET" && endpoint === "products") {
  getAllProducts();
} else if (method === "GET" && endpoint && endpoint.startsWith("products/") && endpoint.split("/")[1]) {
  const id = endpoint.split("/")[1];
  getProductById(id);
} else if (method === "POST" && endpoint === "products") {
  if (!title || !price || !category) {
    const faltantes = [];
    if (!title) faltantes.push("title");
    if (!price) faltantes.push("price");
    if (!category) faltantes.push("category");
    console.log(`Faltan datos para crear el producto: ${faltantes.join(", ")}`);
  } else {
    createProduct(title, price, category);
  }
} else if (method === "DELETE" && endpoint && endpoint.startsWith("products/") && endpoint.split("/")[1]) {
  const id = endpoint.split("/")[1];
  deleteProduct(id);
} else {
  console.log(
    "Comando no reconocido. Uso: npm run start -- <GET|POST|DELETE> products[/id] [title price category]"
  );
}
