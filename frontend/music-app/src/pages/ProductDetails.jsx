// src/pages/ProductDetails.jsx
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { FaStar, FaRegStar } from "react-icons/fa";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://localhost:7073/api/Products/${id}`);
        setProduct(res.data);

        // Set main image
        if (res.data.images && res.data.images.length > 0) {
          setMainImage(`https://localhost:7073${res.data.images[0]}`);
        } else {
          setMainImage(
            res.data.imageUrl
              ? `https://localhost:7073${res.data.imageUrl}`
              : "/placeholder.png"
          );
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <h2>Loading product...</h2>;
  if (!product) return <h2>Product not found</h2>;

  const increaseQty = () => setQuantity((prev) => prev + 1);
  const decreaseQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

 const handleAddToCart = () => {
  const mainImage =
    product.images && product.images.length > 0
      ? `https://localhost:7073${product.images[0]}`
      : product.imageUrl
      ? `https://localhost:7073${product.imageUrl}`
      : "/placeholder.png";

  addToCart({ ...product, qty: quantity, img: mainImage });
};

  return (
    <div className="product-page">
      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <Link to="/">Home</Link> &gt;{" "}
        <Link to={`/category/${product.categoryId}`}>Category</Link> &gt;{" "}
        <span>{product.name}</span>
      </div>

      <div className="product-container">
        {/* Product Images */}
        <div className="product-gallery">
          <div className="thumbnails">
            {(product.images && product.images.length > 0
              ? product.images
              : [product.imageUrl]
            ).map((img, i) => (
              <img
                key={i}
                src={`https://localhost:7073${img}`}
                alt="thumbnail"
                onClick={() => setMainImage(`https://localhost:7073${img}`)}
                className={mainImage === `https://localhost:7073${img}` ? "active" : ""}
              />
            ))}
          </div>

          <div className="product-image">
            <img src={mainImage} alt={product.name} className="zoom-image" />
            <span className="badge in-stock">In Stock</span>
          </div>
        </div>

        {/* Product Info */}
        <div className="product-info">
          <h1 className="product-title">{product.name}</h1>

          {/* Review Stars */}
          <div className="reviews">
            {[...Array(5)].map((_, i) =>
              i < 4 ? <FaStar key={i} color="#ffb703" /> : <FaRegStar key={i} />
            )}
            <span>(120 Reviews)</span>
          </div>

          <p className="product-price">${product.price?.toFixed(2)}</p>
          <p className="product-desc">{product.description}</p>

          {/* Quantity Selector */}
          <div className="quantity-section">
            <span>Quantity:</span>
            <div className="quantity-controls">
              <button onClick={decreaseQty}>−</button>
              <span>{quantity}</span>
              <button onClick={increaseQty}>+</button>
            </div>
          </div>

          {/* Buttons */}
          <div className="button-group">
            <button className="buy-now">Buy It Now</button>
            <button className="add-cart" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>

          {/* Highlights */}
          <div className="highlights">
            <h2>Product Highlights</h2>
            <ul>
              <li>Premium Quality</li>
              <li>Fast Delivery</li>
              <li>Easy Returns</li>
              <li>1-Year Warranty</li>
              <li>Free Shipping</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
