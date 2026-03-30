import React,{useState} from "react";
import {addDonor} from "../service/api";

function DonorForm(){

 const [donor,setDonor]=useState({
  name:"",
  bloodGroup:"",
  city:"",
  phone:"",
  available:true
 });

 const change=(e)=>{
  setDonor({...donor,[e.target.name]:e.target.value});
 };

 const submit=async(e)=>{
  e.preventDefault();
  try {
    const data = await addDonor(donor);
    console.log("Donor added:", data);
    alert("Donor Added");
  } catch (error) {
    console.error("Failed to add donor:", error);
    alert("Failed to add donor: " + error.message);
  }
 };

 return(
  <form onSubmit={submit}>
   <h2>Add Donor</h2>

   <input name="name" placeholder="Name" onChange={change}/>
   <input name="bloodGroup" placeholder="Blood Group" onChange={change}/>
   <input name="city" placeholder="City" onChange={change}/>
   <input name="phone" placeholder="Phone" onChange={change}/>

   <button>Add Donor</button>

  </form>
 )
}

export default DonorForm;