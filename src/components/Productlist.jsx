import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { db } from "../firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { Link } from "react-router-dom";
import ClipLoader from "react-spinners/ClipLoader";
import { auth } from '../firebase';
import "./Productlist.css";

export default function Productlist() {
  const [products, setProducts] = useState([]);
  const [loading, setloading] = useState(true);
  // const x = auth.currentUser.email

  useEffect(() => {

    const timer = setTimeout(()=>{
      setloading(false)
    },500)

    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((doc) => ({ id:doc.id, ...doc.data() }));
      setProducts(list);
    });
    return () =>{
      clearTimeout(timer)
      unsubscribe();}
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <ClipLoader size={60} color="#333" />
        <p>Loading Products...</p>
      </div>
    );
  }
  return (
    <>
      <Navbar />
      <div className="product-list-container">
        <h2>Latest Products :</h2>

        <div className="product-grid">
          {products.length === 0 ? (
            <p className="no-products">No products listed yet.</p>
          ) : (
            products.map((p) => (
              <Link to={`/product/${p.id}`} key={p.id} className="product-link">
                <div className="product-card">
                  <img src={p.imageUrl} alt={p.title} className="product-image" loading="lazy"/>
                  <div className="product-info">
                    <h3>{p.title}</h3>
                    <span className="product-category">{p.category}</span>
                    <p className="product-price">₹{Number(p.price).toLocaleString()}</p>
                    <p className="product-description">
                      {p.description.length > 60
                        ? p.description.slice(0, 60) + "..."
                        : p.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        <footer className="footer">
          <p>© 2025 OLX Clone. Built with React & Firebase.</p>
        </footer>
      </div>
    </>
  );
}
