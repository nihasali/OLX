
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React from 'react'
import Sellform from './components/Sellform'
import Productlist from "./components/Productlist";
import Productdetails from "./components/Productdetails";
import Signup from "./components/Signup";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<ProtectedRoute><Productlist /></ProtectedRoute>} />
        <Route path='/sell' element={<ProtectedRoute><Sellform /></ProtectedRoute>} />
        <Route path="/product/:id" element={<ProtectedRoute> <Productdetails/> </ProtectedRoute>} />
        <Route path = '/signup' element={<Signup/>} />
        <Route path = '/login' element={<Login/>} />
      </Routes>
    </Router>
  )
}

export default App