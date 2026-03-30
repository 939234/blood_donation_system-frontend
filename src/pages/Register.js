import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../service/api";

function Register() {
 const navigate = useNavigate();

 const [user,setUser] = useState({
  name:"",
  email:"",
  password:"",
  role:"donor"
 });

 const handleChange = (e)=>{
  setUser({...user,[e.target.name]:e.target.value});
 };

 const submit = async(e)=>{
  e.preventDefault();

  try{
   const data = await registerUser(user);
   console.log(data);
   alert("Registration Successful ❤️");
   navigate("/login");
  }
  catch(error){
   console.error("Registration error:", error);
   alert("Registration Failed: " + error.message);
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

 return(
  <div style={container}>

   <form onSubmit={submit} style={formBox}>

    <h2 style={title}>Create Account</h2>

    <input
     name="name"
     placeholder="Full Name"
     style={input}
     onChange={handleChange}
    />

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

    <select
     name="role"
     style={input}
     onChange={handleChange}
    >
      <option value="donor">Donor</option>
      <option value="user">User</option>
    </select>

    <button style={button}>
      Register
    </button>

   </form>

  </div>
 )

}

export default Register;