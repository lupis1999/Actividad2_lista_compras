import { useState } from "react";
import "./App.css";

function App() {
  // Estado que almacena los productos
  const [productos, setProductos] = useState([]);

  // Estado para el texto del input
  const [nuevoProducto, setNuevoProducto] = useState("");

  // Agregar producto
  const agregarProducto = () => {
    if (nuevoProducto.trim() === "") {
      return;
    }

    setProductos([...productos, nuevoProducto]);
    setNuevoProducto("");
  };

  // Eliminar producto
  const eliminarProducto = (indice) => {
    const nuevaLista = productos.filter(
      (_, index) => index !== indice
    );

    setProductos(nuevaLista);
  };

  return (
    <div className="contenedor">
      <h1>🛒 Lista de Compras</h1>

      <div className="formulario">
        <input
          type="text"
          placeholder="Escribe un producto..."
          value={nuevoProducto}
          onChange={(e) => setNuevoProducto(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              agregarProducto();
            }
          }}
        />

        <button onClick={agregarProducto}>
          Agregar
        </button>
      </div>

      <div className="lista">
        <h2>Productos</h2>

        {productos.length === 0 ? (
          <p>No hay productos en la lista.</p>
        ) : (
          <ul>
            {productos.map((producto, indice) => (
              <li key={indice}>
                <span>{producto}</span>

                <button
                  onClick={() => eliminarProducto(indice)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="contador">
        Total de productos: {productos.length}
      </p>
    </div>
  );
}

export default App;