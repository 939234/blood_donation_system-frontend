import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import DonorForm from "./pages/DonorForm";
import DonorList from "./pages/DonorList";
import RequestForm from "./pages/RequestForm";
import Home from "./pages/Home";

function App(){

 return(
  <Router>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/register" element={<Register/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/donor-form" element={<DonorForm/>} />
      <Route path="/donor-list" element={<DonorList/>} />
      <Route path="/request-form" element={<RequestForm/>} />
    </Routes>
  </Router>
 )

}

export default App;