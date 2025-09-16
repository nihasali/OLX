import React, { useState } from "react";
import axios from "axios";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import Navbar from "../components/Navbar";
import "./Sellform.css";
import { Link, useNavigate } from "react-router-dom";

export default function SellForm() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Bike");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const CLOUD_NAME = 'dl2ewomer';       
  const UPLOAD_PRESET = 'OLX_CLONE'; 

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file)); 
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async () => {
    if (!title || !price || !description || !image) {
      return alert("Please fill all fields and upload an image");
    }

    try {
      setLoading(true);

      
      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", UPLOAD_PRESET);

      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        formData
      );

      const imageUrl = res.data.secure_url; 

      await addDoc(collection(db, "products"), {
        title,
        category,
        price: Number(price),
        description,
        imageUrl,
        createdAt: serverTimestamp(),
      });

      alert("Product listed successfully!");
      navigate('/')

      
      setTitle("");
      setCategory("Bike");
      setPrice("");
      setDescription("");
      setImage(null);
      setPreview(null);

    } catch (error) {
      console.error("Error adding product:", error);
      alert("❌ Failed to list product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="sell-form-container">
        <h2>Sell Product</h2>

        <input
          className="input-field"
          placeholder="Product Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          className="input-field"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Bike">Bike</option>
          <option value="Pet">Pet</option>
          <option value="Electronics">Electronics</option>
        </select>

        <input
          className="input-field"
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <textarea
          className="input-field"
          placeholder="Description"
          rows="4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          className="input-field"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        {preview && (
          <div className="image-preview">
            <p>Image Preview:</p>
            <img src={preview} alt="Preview" className="preview-img-small" />
          </div>
        )}


        <button
          className="submit-btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Uploading..." : "Submit"}
        </button>
      </div>
    </>
  );
}
