import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        const filteredProducts = data.products.filter(
          (prod) => prod.price >= 10
        );
        setProducts(filteredProducts);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container">
      <h2 className="title">Elegant Product Collection</h2>

      <table className="styled-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Return</th>
            <th>Shipping</th>
            <th>Image</th>
          </tr>
        </thead>

        <tbody>
          {products.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.title}</td>
              <td className="price">₹ {prod.price}</td>
              <td className="rating">⭐ {prod.rating}</td>
              <td>
                {prod.returnPolicy || "7 Days Return Available"}
              </td>
              <td>
                {prod.shippingInformation || "Free Shipping"}
              </td>
              <td>
                <a
                  href={prod.thumbnail}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={prod.thumbnail}
                    alt={prod.title}
                    className="product-img"
                  />
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
