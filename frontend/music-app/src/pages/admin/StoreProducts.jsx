// StoreProducts.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function StoreProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://localhost:7034/api/product/store")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Shop Products</h2>
      <div className="grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.imageUrl} alt={p.name} />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
