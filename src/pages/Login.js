import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../service/api";

function Login() {
 const navigate = useNavigate();

 const [user,setUser] = useState({
  email:"",
  password:""
 });

 const handleChange = (e)=>{
  setUser({...user,[e.target.name]:e.target.value});
 };

 const submit = async(e)=>{
  e.preventDefault();

  try{
   const data = await loginUser(user);
   console.log(data);

   alert("Login Successful ❤️");
   navigate("/");
  }
  catch(error){
   console.error("Login error:", error);
   alert("Login Failed: " + error.message);
  }
 };

 const container = {
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  height:"90vh",
  background:"linear-gradient(to right,#b71c1c,#e53935)",
  fontFamily:"Arial"
 };

 const formBox = {
  background:"white",
  padding:"40px",
  borderRadius:"10px",
  width:"350px",
  boxShadow:"0 8px 20px rgba(0,0,0,0.2)",
  textAlign:"center"
 };

 const title = {
  color:"#c62828",
  marginBottom:"20px"
 };

 const input = {
  width:"100%",
  padding:"12px",
  margin:"10px 0",
  borderRadius:"6px",
  border:"1px solid #ccc",
  fontSize:"14px"
 };

 const button = {
  width:"100%",
  padding:"12px",
  background:"#c62828",
  color:"white",
  border:"none",
  borderRadius:"25px",
  fontSize:"16px",
  cursor:"pointer",
  marginTop:"10px"
 };

 const text = {
  marginTop:"15px",
  fontSize:"14px"
 };

 const link = {
  color:"#c62828",
  textDecoration:"none",
  fontWeight:"bold"
 };

 return(
  <div style={container}>

   <form onSubmit={submit} style={formBox}>

    <h2 style={title}>Login</h2>

    <input
     name="email"
     placeholder="Email Address"
     style={input}
     onChange={handleChange}
    />

    <input
     type="password"
     name="password"
     placeholder="Password"
     style={input}
     onChange={handleChange}
    />

    <button style={button}>
      Login
    </button>

    <p style={text}>
      Don't have an account? 
      <a href="/register" style={link}> Register</a>
    </p>

   </form>

  </div>
 )

}

export default Login;