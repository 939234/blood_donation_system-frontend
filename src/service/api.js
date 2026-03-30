
const API = process.env.REACT_APP_API_URL || "/api";

export const registerUser = async (data) => {
  const res = await fetch(`${API}/auth/register`,{
  method:"POST",
  headers:{
   "Content-Type":"application/json"
  },
  body:JSON.stringify(data)
 });

 if(!res.ok){
  throw new Error("Server error");
 } return res.json();
};
export const loginUser = async (data) => {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });

  if(!res.ok){
    throw new Error("Server error");
  }
  return res.json();
};

export const addDonor = async (data) => {
  const res = await fetch(`${API}/donors`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });

  if(!res.ok){
    throw new Error("Server error");
  }
  return res.json();
};

export const getDonors = async () => {
  const res = await fetch(`${API}/donors`);

  if(!res.ok){
    throw new Error("Server error");
  }
  return res.json();
};

export const searchDonors = async (group) => {
  const res = await fetch(`${API}/donors/search/${group}`);

  if(!res.ok){
    throw new Error("Server error");
  }
  return res.json();
};

export const createRequest = async (data) => {
  const res = await fetch(`${API}/requests`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });

  if(!res.ok){
    throw new Error("Server error");
  }
  return res.json();
};
 