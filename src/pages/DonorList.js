import React, { useEffect, useState } from "react";
import { getDonors } from "../service/api";

function DonorList() {

  const [donors, setDonors] = useState([]);

  useEffect(() => {
    loadDonors();
  }, []);

  const loadDonors = async () => {
    try {
      const data = await getDonors();

      console.log(data); // check response

      if (Array.isArray(data)) {
        setDonors(data);
      } else {
        setDonors([]);
      }
    } catch (error) {
      console.error("Failed to load donors:", error);
      setDonors([]);
    }
  };

  return (
    <div>

      <h2>Available Donors</h2>

      {donors.length === 0 ? (
        <p>No donors available</p>
      ) : (
        donors.map((d, index) => (
          <div key={index}>
            {d.name} - {d.bloodGroup} - {d.city}
          </div>
        ))
      )}

    </div>
  );
}

export default DonorList;