import React,{useState} from "react";
import {createRequest} from "../service/api";

function RequestForm(){

 const [data,setData]=useState({
  patientName:"",
  bloodGroup:"",
  hospital:"",
  city:""
 });

 const change=(e)=>{
  setData({...data,[e.target.name]:e.target.value});
 };

 const submit=async(e)=>{
  e.preventDefault();
  try {
    const result = await createRequest(data);
    console.log("Request created:", result);
    alert("Request Sent");
  } catch (error) {
    console.error("Failed to send request:", error);
    alert("Failed to send request: " + error.message);
  }
 };

 return(
  <form onSubmit={submit}>
   <h2>Blood Request</h2>

   <input name="patientName" placeholder="Patient Name" onChange={change}/>
   <input name="bloodGroup" placeholder="Blood Group" onChange={change}/>
   <input name="hospital" placeholder="Hospital" onChange={change}/>
   <input name="city" placeholder="City" onChange={change}/>

   <button>Submit Request</button>

  </form>
 )
}

export default RequestForm;