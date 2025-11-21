import React, { useState, useEffect, useRef } from "react";
import "./HeroSection.css";
import {
  FaShoppingCart,
  FaHeart,
  FaSearch,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";


import service1 from "../assets/services1.svg";
import service2 from "../assets/services2.svg";
import service3 from "../assets/services3.svg";
import service4 from "../assets/services4.svg";

import blog1 from "../assets/blog1.jpg";
import blog2 from "../assets/blog2.jpg";
import blog3 from "../assets/blog3.jpg";

// Import images
import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import items1 from "../assets/items1.jpg";
import items2 from "../assets/items2.jpg";
import items3 from "../assets/items3.jpg";
import latest1 from "../assets/latest1.jpg";
import latest2 from "../assets/latest2.jpg";
import latest3 from "../assets/latest3.jpg";
import latest4 from "../assets/latest4.jpg";
import latest5 from "../assets/latest5.jpg";
import latest6 from "../assets/latest6.jpg";
import latest7 from "../assets/latest7.jpg";
import latest8 from "../assets/latest8.jpg";
import founderImg from "../assets/founder-img.png";

// ✅ Featured products
const featuredProducts = [
  {
    id: 1,
    name: "Cashmere Tank + Bag",
    price: 98.0,
    oldPrice: 120.0,
    image: latest5,
    hoverImage: latest6,
  },
  {
    id: 2,
    name: "Cashmere Tank + Bag",
    price: 98.0,
    oldPrice: 120.0,
    image: latest6,
    hoverImage: latest7,
  },
  {
    id: 3,
    name: "Cashmere Tank + Bag",
    price: 98.0,
    oldPrice: 120.0,
    image: latest7,
    hoverImage: latest8,
  },
  {
    id: 4,
    name: "Cashmere Tank + Bag",
    price: 98.0,
    oldPrice: 120.0,
    image: latest8,
    hoverImage: latest5,
  },
  {
    id: 5,
    name: "Cashmere Tank + Bag",
    price: 98.0,
    oldPrice: 120.0,
    image: latest6,
    hoverImage: latest7,
  },
  {
    id: 6,
    name: "Cashmere Tank + Bag",
    price: 98.0,
    oldPrice: 120.0,
    image: latest7,
    hoverImage: latest8,
  },
];

const servicesData = [
  {
    id: 1,
    icon: service1,
    title: "Fast & Free Delivery",
    desc: "Free delivery on all orders",
  },
  {
    id: 2,
    icon: service2,
    title: "Secure Payment",
    desc: "Free delivery on all orders",
  },
  {
    id: 3,
    icon: service3,
    title: "Money Back Guarantee",
    desc: "Free delivery on all orders",
  },
  {
    id: 4,
    icon: service4,
    title: "Online Support",
    desc: "Free delivery on all orders",
  },
];

const HeroSection = () => {
  // ---------------- HERO SLIDER ----------------
  const slides = [
    {
      image: hero1,
      title: "Minimal Menz Style",
      text: "Consectetur adipisicing elit. Laborum fuga incidunt laboriosam voluptas iure, delectus dignissimos facilis neque nulla earum.",
    },
    {
      image: hero2,
      title: "Minimal Women Style",
      text: "Consectetur adipisicing elit. Laborum fuga incidunt laboriosam voluptas iure, delectus dignissimos facilis neque nulla earum.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  // ---------------- TRENDING PRODUCTS ----------------
  const [activeTab, setActiveTab] = useState("Men");

  const products = {
    Men: [
      { id: 1, name: "Men Jacket", img: latest1, price: "$59" },
      { id: 2, name: "Casual Shirt", img: latest2, price: "$39" },
      { id: 3, name: "Sports Shoes", img: latest3, price: "$79" },
    ],
    Women: [
      { id: 4, name: "Women Dress", img: latest4, price: "$69" },
      { id: 5, name: "Handbag", img: latest3, price: "$49" },
      { id: 6, name: "High Heels", img: latest1, price: "$89" },
    ],
    Baby: [
      { id: 7, name: "Baby T-Shirt", img: latest4, price: "$19" },
      { id: 8, name: "Baby Shoes", img: latest2, price: "$25" },
      { id: 9, name: "Baby Dress", img: latest1, price: "$29" },
    ],
    Fashion: [
      { id: 10, name: "Sunglasses", img: latest4, price: "$39" },
      { id: 11, name: "Wrist Watch", img: latest1, price: "$99" },
      { id: 12, name: "Cap", img: latest2, price: "$15" },
    ],
  };

  // ---------------- TESTIMONIALS ----------------
  const testimonials = [
    {
      title: "Customer Testimonial",
      text: "Everybody is different, which is why we offer styles for every body. Laborum fuga incidunt laboriosam voluptas iure, delectus dignissimos facilis neque nulla earum.",
      name: "Petey Cruiser",
      role: "Designer at Colorlib",
      image: founderImg,
    },
    {
      title: "Customer Testimonial",
      text: "The clothes are top quality and delivery was super fast. Highly recommend for fashion lovers!",
      name: "Sarah Johnson",
      role: "Fashion Blogger",
      image: founderImg,
    },
    {
      title: "Customer Testimonial",
      text: "I found amazing styles for my kids. Prices are fair and quality is excellent!",
      name: "David Smith",
      role: "Happy Customer",
      image: founderImg,
    },
  ];

  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // ---------------- FEATURED SLIDER (INFINITE LOOP) ----------------
  const sliderRef = useRef(null);
  const [clonedProducts, setClonedProducts] = useState([]);

  useEffect(() => {
    if (featuredProducts.length > 0) {
      // Clone first & last 3
      setClonedProducts([
        ...featuredProducts.slice(-3),
        ...featuredProducts,
        ...featuredProducts.slice(0, 3),
      ]);

      // Jump to first real product
      setTimeout(() => {
        if (sliderRef.current) {
          const cardWidth = sliderRef.current.firstChild.offsetWidth + 16;
          sliderRef.current.scrollLeft = cardWidth * 3;
        }
      }, 50);
    }
  }, []);

  const scroll = (dir) => {
    const container = sliderRef.current;
    const cardWidth = container.firstChild.offsetWidth + 16;

    container.scrollBy({
      left: dir === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });

    // Reset to real slides when reaching fake edges
    setTimeout(() => {
      if (container.scrollLeft <= 0) {
        container.scrollLeft = featuredProducts.length * cardWidth;
      } else if (
        container.scrollLeft + container.offsetWidth >=
        container.scrollWidth
      ) {
        container.scrollLeft = cardWidth * 3;
      }
    }, 400);
  };
const blogPosts = [
  {
    id: 1,
    img: blog1,
    category: "Fashion Tips",
    title: "What Curling Irons Are The Best Ones",
    desc: "Consectetur adipisicing elit. Laborum fuga incidunt laboriosam voluptas iure, delectus..",
    link: "pro-details.html",
  },
  {
    id: 2,
    img: blog2,
    category: "Fashion Tips",
    title: "Vogue's Ultimate Guide To Autumn / Winter 2019 Shoes",
    desc: "Consectetur adipisicing elit. Laborum fuga incidunt laboriosam voluptas iure, delectus..",
    link: "pro-details.html",
  },
  {
    id: 3,
    img: blog3,
    category: "Fashion Tips",
    title: "What Curling Irons Are The Best Ones",
    desc: "Consectetur adipisicing elit. Laborum fuga incidunt laboriosam voluptas iure, delectus..",
    link: "pro-details.html",
  },
];

  return (
    <>
      {/* ---------------- HERO SLIDER ---------------- */}
      <section className="hero-slider">
        <div className="slider-container">
          <div className="slider-image">
            <img
              src={slides[currentIndex].image}
              alt="hero"
              className="fade-in"
            />
          </div>

          <div className="slider-content">
            <div
              className={`hero-caption ${
                currentIndex % 2 === 0 ? "slide-left" : "slide-right"
              }`}
            >
              <span>Fashion Sale</span>
              <h1>{slides[currentIndex].title}</h1>
              <p>{slides[currentIndex].text}</p>
              <a href="/shop" className="btn_1 hero-btn">
                Shop Now
              </a>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="slider-dots">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </section>

      {/* ---------------- ITEMS GRID ---------------- */}
      <section className="items-product1">
        <div className="container">
          <div className="items-grid">
            <div className="single-items">
              <div className="items-img">
                <img src={items1} alt="Item 1" />
                <div className="overlay">
                  <h4>
                    <a href="#">Men’s Fashion</a>
                  </h4>
                  <a href="#" className="browse-btn">
                    Shop Now
                  </a>
                </div>
              </div>
            </div>

            <div className="single-items">
              <div className="items-img">
                <img src={items2} alt="Item 2" />
                <div className="overlay">
                  <h4>
                    <a href="#">Women’s Fashion</a>
                  </h4>
                  <a href="#" className="browse-btn">
                    Shop Now
                  </a>
                </div>
              </div>
            </div>

            <div className="single-items">
              <div className="items-img">
                <img src={items3} alt="Item 3" />
                <div className="overlay">
                  <h4>
                    <a href="#">Accessories</a>
                  </h4>
                  <a href="#" className="browse-btn">
                    Shop Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- TRENDING PRODUCTS ---------------- */}
      <section className="trending-section">
        <div className="trending-header">
          <h2>Trending This Week</h2>
          <div className="trending-nav">
            {Object.keys(products).map((category) => (
              <button
                key={category}
                className={activeTab === category ? "active" : ""}
                onClick={() => setActiveTab(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="trending-grid">
          {products[activeTab].map((item) => (
            <div key={item.id} className="trending-card">
              <div className="img-wrapper">
                <img src={item.img} alt={item.name} />
                <div className="overlay">
                  <a href="#" className="icon-btn">
                    <i className="fas fa-heart"></i>
                  </a>
                  <a href="#" className="icon-btn">
                    <i className="fas fa-shopping-cart"></i>
                  </a>
                  <a href="#" className="icon-btn">
                    <i className="fas fa-search"></i>
                  </a>
                </div>
              </div>
              <h3>{item.name}</h3>
              <p className="price">{item.price}</p>
              <a href="#" className="shop-now">
                Shop Now
              </a>
            </div>
          ))}
        </div>
      </section>

{/* ---------------- TESTIMONIALS ---------------- */}
<section className="testimonial-area testimonial-padding">
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-xl-10 col-lg-10 col-md-11">
        <div className="h1-testimonial-active text-center">
          <div className="single-testimonial">
            <div className="testimonial-caption fade-in">
              <div className="testimonial-top-cap">
                <h2>{testimonials[testimonialIndex].title}</h2>
                <p>{testimonials[testimonialIndex].text}</p>
              </div>

              {/* Founder Info */}
              <div className="testimonial-founder d-flex align-items-center justify-content-center">
                <div className="founder-img">
                  <img
                    src={testimonials[testimonialIndex].image}
                    alt={testimonials[testimonialIndex].name}
                  />
                </div>
                <div className="founder-text">
                  <span>{testimonials[testimonialIndex].name}</span>
                  <p>{testimonials[testimonialIndex].role}</p>
                </div>
              </div>

              {/* ⭐ Star Rating */}
              <div className="testimonial-stars">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <span
                      key={i}
                      className={`star ${
                        i < testimonials[testimonialIndex].rating
                          ? "filled"
                          : ""
                      }`}
                    >
                      ★
                    </span>
                  ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="testimonial-controls">
            <button onClick={prevTestimonial} className="prev-btn">
              ❮
            </button>
            <button onClick={nextTestimonial} className="next-btn">
              ❯
            </button>
          </div>

          {/* Dots */}
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <span
                key={index}
                className={`dot ${
                  index === testimonialIndex ? "active" : ""
                }`}
                onClick={() => setTestimonialIndex(index)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* ---------------- FEATURED PRODUCTS SLIDER ---------------- */}
      <section className="featured-slider">
        <h2 className="section-title">Featured Products</h2>
        <div className="slider-wrapper">
          <button className="nav-btn left" onClick={() => scroll("left")}>
            <FaChevronLeft />
          </button>

          <div className="cards-container" ref={sliderRef}>
            {clonedProducts.map((product, idx) => (
              <div className="product-card" key={idx}>
                <div className="image-container">
                  <img
                    className="default-img"
                    src={product.image}
                    alt={product.name}
                  />
                  <img
                    className="hover-img"
                    src={product.hoverImage}
                    alt={product.name}
                  />
                  {/* <div className="icons">
                    <FaShoppingCart />
                    <FaHeart />
                    <FaSearch />
                  </div> */}
                </div>
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <div className="prices">
                    <span className="current-price">${product.price}</span>
                    <span className="old-price">${product.oldPrice}</span>
                  </div>
                  <button className="cart-btn">
                    Add to Cart ${product.price}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button className="nav-btn right" onClick={() => scroll("right")}>
            <FaChevronRight />
          </button>
        </div>
      </section>
        <section className="home-blog">
      <div className="container">
        <div className="section-tittle text-center">
          <h2>Latest News</h2>
        </div>
        <div className="blog-row">
          {blogPosts.map((post) => (
            <div className="blog-card" key={post.id}>
              <div className="blog-img">
                <a href={post.link}>
                  <img src={post.img} alt={post.title} />
                </a>
              </div>
              <div className="blogs-cap">
                <span>{post.category}</span>
                <h5>
                  <a href={post.link}>{post.title}</a>
                </h5>
                <p>{post.desc}</p>
                <a href={post.link} className="red-btn">
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

        <section className="categories-area">
      <div className="container">
        <div className="row">
          {servicesData.map((service) => (
            <div className="col" key={service.id}>
              <div className="single-cat text-center">
                <div className="cat-icon">
                  <img src={service.icon} alt={service.title} />
                </div>
                <div className="cat-cap">
                  <h5>{service.title}</h5>
                  <p>{service.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <br />
    <br />
    <br />
    <br />
    </>
  );
};

export default HeroSection;
