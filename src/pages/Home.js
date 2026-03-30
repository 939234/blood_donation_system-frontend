import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getDonors, searchDonors } from "../service/api";

function Home() {
 const [donors, setDonors] = useState([]);
 const [bloodRequests, setBloodRequests] = useState([]);
 const [searchGroup, setSearchGroup] = useState("");
 const [searchCity, setSearchCity] = useState("");
 const [filteredDonors, setFilteredDonors] = useState([]);

 useEffect(() => {
  loadDonors();
  loadBloodRequests();
 }, []);

 const loadDonors = async () => {
  try {
   const data = await getDonors();
   setDonors(data);
   setFilteredDonors(data);
  } catch (error) {
   console.error("Failed to load donors:", error);
  }
 };

 const loadBloodRequests = async () => {
  // Assuming there's an API for blood requests - for now using mock data
  const mockRequests = [
   { id: 1, bloodGroup: "A+", city: "Mumbai", patientName: "John Doe", hospital: "City Hospital", urgency: "High" },
   { id: 2, bloodGroup: "O-", city: "Delhi", patientName: "Jane Smith", hospital: "Apollo Hospital", urgency: "Medium" },
   { id: 3, bloodGroup: "B+", city: "Bangalore", patientName: "Bob Johnson", hospital: "Manipal Hospital", urgency: "High" }
  ];
  setBloodRequests(mockRequests);
 };

 const handleSearch = async () => {
  if (searchGroup) {
   try {
    const data = await searchDonors(searchGroup);
    let filtered = data;
    if (searchCity) {
     filtered = data.filter(donor => donor.city.toLowerCase().includes(searchCity.toLowerCase()));
    }
    setFilteredDonors(filtered);
   } catch (error) {
    console.error("Failed to search donors:", error);
    setFilteredDonors([]);
   }
  } else {
   let filtered = donors;
   if (searchCity) {
    filtered = donors.filter(donor => donor.city.toLowerCase().includes(searchCity.toLowerCase()));
   }
   setFilteredDonors(filtered);
  }
 };

 const container = {
  fontFamily: "Arial",
  padding: "20px",
  maxWidth: "1200px",
  margin: "0 auto"
 };

 const header = {
  textAlign: "center",
  color: "#c62828",
  marginBottom: "30px"
 };

 const searchSection = {
  background: "#f9f9f9",
  padding: "20px",
  borderRadius: "10px",
  marginBottom: "30px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
 };

 const searchForm = {
  display: "flex",
  gap: "15px",
  alignItems: "center",
  justifyContent: "center",
  flexWrap: "wrap"
 };

 const input = {
  padding: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "14px",
  minWidth: "150px"
 };

 const button = {
  padding: "10px 20px",
  background: "#c62828",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "14px"
 };

 const section = {
  marginBottom: "40px"
 };

 const sectionTitle = {
  color: "#c62828",
  borderBottom: "2px solid #c62828",
  paddingBottom: "10px",
  marginBottom: "20px"
 };

 const card = {
  background: "white",
  padding: "15px",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  marginBottom: "15px",
  borderLeft: "4px solid #c62828"
 };

 const requestCard = {
  background: "white",
  padding: "15px",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  marginBottom: "15px",
  borderLeft: "4px solid #e53935"
 };

 const urgencyHigh = {
  color: "#d32f2f",
  fontWeight: "bold"
 };

 const urgencyMedium = {
  color: "#f57c00",
  fontWeight: "bold"
 };

 return (
  <div style={container}>
   <h1 style={header}>Blood Donation Dashboard</h1>

   {/* Search Section */}
   <div style={searchSection}>
    <h2 style={sectionTitle}>Find Blood Donors</h2>
    <div style={searchForm}>
     <select
      style={input}
      value={searchGroup}
      onChange={(e) => setSearchGroup(e.target.value)}
     >
      <option value="">Select Blood Group</option>
      <option value="A+">A+</option>
      <option value="A-">A-</option>
      <option value="B+">B+</option>
      <option value="B-">B-</option>
      <option value="AB+">AB+</option>
      <option value="AB-">AB-</option>
      <option value="O+">O+</option>
      <option value="O-">O-</option>
     </select>

     <input
      type="text"
      placeholder="Enter City"
      style={input}
      value={searchCity}
      onChange={(e) => setSearchCity(e.target.value)}
     />

     <button style={button} onClick={handleSearch}>Search Donors</button>
     <Link to="/donor-form" style={{ textDecoration: 'none' }}>
      <button style={{...button, background: '#4caf50'}}>Become a Donor</button>
     </Link>
    </div>
   </div>

   {/* Available Donors */}
   <div style={section}>
    <h2 style={sectionTitle}>Available Donors ({filteredDonors.length})</h2>
    {filteredDonors.length === 0 ? (
     <p>No donors found matching your criteria.</p>
    ) : (
     filteredDonors.map((donor, index) => (
      <div key={index} style={card}>
       <h3>{donor.name}</h3>
       <p><strong>Blood Group:</strong> {donor.bloodGroup}</p>
       <p><strong>City:</strong> {donor.city}</p>
       <p><strong>Contact:</strong> {donor.email || donor.phone || "Contact for details"}</p>
      </div>
     ))
    )}
   </div>

   {/* Blood Requests */}
   <div style={section}>
    <h2 style={sectionTitle}>Urgent Blood Requests</h2>
    {bloodRequests.map((request) => (
     <div key={request.id} style={requestCard}>
      <h3>Patient: {request.patientName}</h3>
      <p><strong>Blood Group Needed:</strong> {request.bloodGroup}</p>
      <p><strong>City:</strong> {request.city}</p>
      <p><strong>Hospital:</strong> {request.hospital}</p>
      <p><strong>Urgency:</strong> <span style={request.urgency === 'High' ? urgencyHigh : urgencyMedium}>{request.urgency}</span></p>
      <button style={{...button, background: "#e53935"}}>Contact to Donate</button>
     </div>
    ))}
   </div>
  </div>
 );
}

export default Home;