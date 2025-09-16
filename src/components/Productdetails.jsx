import { doc,getDoc } from 'firebase/firestore';
import { db } from "../firebase";
import React, { useEffect, useState } from 'react';
import Navbar from "./Navbar";
import { useNavigate, useParams } from 'react-router-dom';
import "./Productdetails.css";

function Productdetails() {

    const {id} = useParams();
    const navigate = useNavigate();
    const [product,setproduct]=useState(null);
    const [loading,setloading]=useState(true)

    useEffect(()=>{
        const fetchproduct = async () =>{
            try{
                const docref = doc(db,'products',id)
                const docsnap = await getDoc(docref);

                if(docsnap.exists()){
                    setproduct({id:docsnap.id,...docsnap.data()});
                }else{
                    alert('product not found')
                    navigate('/')
                }
            }catch(error){
                console.log('error at productdetails:',error);
            }finally{
                setloading(false);
            }
        }

        fetchproduct();
    },[id,navigate])

    if (loading) return <p className="loading">Loading product details...</p>;

  return (
    <>
      <Navbar />
      <div className="details-container">
        {product && (
          <div className="details-card">
            <img src={product.imageUrl} alt={product.title} className="details-image" loading="lazy" />
            <div className="details-info">
              <h2>{product.title}</h2>
              <span className="details-category">{product.category}</span>
              <p className="details-price">₹{product.price}</p>
              <p className="details-description">{product.description}</p>
              <button className="back-btn" onClick={() => navigate("/")}>
                ← Back to Products
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Productdetails