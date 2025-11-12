// import { useEffect, useState } from 'react'
// import React from 'react'

// function Home() {
//     const [count, setCount] = useState(0);
//     useEffect (() =>{
//         const timer =setInterval(() => {
//             setCount(count+1);
//         }, 1000);
//         return() =>{
//             clearInterval(timer);
//         };
//     }, [count] );
//   return (
//     <div>
//       <h1> Count : {count} </h1>
//     </div>
//   )
// }

// export default Home


// import React from 'react'
// const products = [
//   {
//     name: "Red Shirt",
//     price: 299,
//     stock: 30,
//     description: "A bright red cotton shirt for casual wear.",
//     image: "https://images.unsplash.com/photo-1581089781785-603411fa81e5"
//   },
//   {
//     name: "Blue Jeans",
//     price: 799,
//     stock: 25,
//     description: "Classic blue denim jeans with a modern fit.",
//     image: "https://images.unsplash.com/photo-1583001951287-83d5b0d0c2b4"
//   },
//   {
//     name: "Black T-Shirt",
//     price: 199,
//     stock: 50,
//     description: "Soft black t-shirt made of premium cotton.",
//     image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
//   },
//   {
//     name: "White Sneakers",
//     price: 999,
//     stock: 15,
//     description: "Comfortable white sneakers for everyday wear.",
//     image: "https://images.unsplash.com/photo-1519741497674-611481863552"
//   },
//   {
//     name: "Leather Jacket",
//     price: 2499,
//     stock: 10,
//     description: "Stylish black leather jacket for winter.",
//     image: "https://images.unsplash.com/photo-1551024601-bec78aea704b"
//   },
//   {
//     name: "Green Hoodie",
//     price: 699,
//     stock: 20,
//     description: "Soft fleece green hoodie with kangaroo pocket.",
//     image: "https://images.unsplash.com/photo-1618354691373-d851c8f7a1df"
//   },
//   {
//     name: "Running Shoes",
//     price: 1299,
//     stock: 18,
//     description: "Lightweight running shoes with breathable mesh.",
//     image: "https://images.unsplash.com/photo-1606813902911-9b3c0a3d4d2c"
//   },
//   {
//     name: "Formal Trousers",
//     price: 899,
//     stock: 22,
//     description: "Slim fit black trousers perfect for office wear.",
//     image: "https://images.unsplash.com/photo-1594633312681-7c67d4c4b2a1"
//   },
//   {
//     name: "Casual Cap",
//     price: 149,
//     stock: 40,
//     description: "Adjustable cotton cap suitable for all outfits.",
//     image: "https://images.unsplash.com/photo-1606811841276-0dfb96b9b96a"
//   },
//   {
//     name: "Analog Watch",
//     price: 1599,
//     stock: 12,
//     description: "Elegant analog wristwatch with leather strap.",
//     image: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f"
//   },
//   {
//     name: "Sunglasses",
//     price: 499,
//     stock: 28,
//     description: "UV-protected sunglasses for stylish looks.",
//     image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
//   },
//   {
//     name: "Denim Jacket",
//     price: 1299,
//     stock: 14,
//     description: "Classic blue denim jacket for all seasons.",
//     image: "https://images.unsplash.com/photo-1592878904946-b3cd8a7a1c1f"
//   },
//   {
//     name: "Sports Shorts",
//     price: 299,
//     stock: 35,
//     description: "Comfortable shorts suitable for workouts.",
//     image: "https://images.unsplash.com/photo-1594620301073-49f4d63d38e8"
//   },
//   {
//     name: "Floral Dress",
//     price: 899,
//     stock: 20,
//     description: "Beautiful floral printed summer dress.",
//     image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
//   },
//   {
//     name: "Black Heels",
//     price: 1299,
//     stock: 16,
//     description: "Elegant black heels for party and office wear.",
//     image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
//   },
//   {
//     name: "Backpack",
//     price: 699,
//     stock: 30,
//     description: "Durable backpack ideal for travel or college.",
//     image: "https://images.unsplash.com/photo-1596443836498-6a5ef2f88b6d"
//   },
//   {
//     name: "Wrist Band",
//     price: 99,
//     stock: 60,
//     description: "Stylish unisex wrist band made of silicone.",
//     image: "https://images.unsplash.com/photo-1592878904946-b3cd8a7a1c1f"
//   },
//   {
//     name: "Formal Shirt",
//     price: 599,
//     stock: 25,
//     description: "White formal shirt for meetings and interviews.",
//     image: "https://images.unsplash.com/photo-1581089781785-603411fa81e5"
//   },
//   {
//     name: "Winter Scarf",
//     price: 349,
//     stock: 40,
//     description: "Soft woolen scarf to keep you warm and stylish.",
//     image: "https://images.unsplash.com/photo-1551024601-bec78aea704b"
//   },
//   {
//     name: "Leather Belt",
//     price: 299,
//     stock: 35,
//     description: "Premium quality leather belt for formal wear.",
//     image: "https://images.unsplash.com/photo-1583001951287-83d5b0d0c2b4"
//   }
// ];

// function Home() {
//   return (
//     <div>
//       <h1 className="title">Products</h1>

//       <div className="products-container">
//         {products.map((prod, index) => (
//           <div key={index} className="product-card">
//             <img src={prod.image} alt={prod.name} className="product-image" />

//             <h2 className="product-name">{prod.name}</h2>
//             <p className="product-description">{prod.description}</p>
//             <p className="product-price">Price : ₹{prod.price}</p>
//             <p className="product-stock">Stock : {prod.stock}</p>

//             <button>Add to Cart</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// export default Home

import React from "react";
import "../App.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to Our College Feedback System 🎓</h1>
        <p>
          At <strong>ABC College of Engineering</strong>, we believe that education is a lifelong journey powered by curiosity, creativity, and collaboration.
          Our mission is to nurture students into confident professionals and responsible citizens who can shape the future with innovation and integrity.
        </p>

        <p>
          The <strong>College Feedback System</strong> is designed to bridge the communication gap between students and faculty.
          It allows students to share their learning experiences, thoughts, and suggestions in a transparent and meaningful way.
          Teachers can view constructive feedback to continually improve their teaching methods and overall academic experience.
        </p>

        <p>
          Together, let’s create a culture of growth, respect, and excellence — because every opinion matters, and every idea can inspire change.
        </p>

        <p className="home-footer">
          ✨ Empowering Education. Inspiring Minds. Building Futures. ✨
        </p>
      </div>
    </div>
  );
}

export default Home;
