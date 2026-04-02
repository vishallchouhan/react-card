import React from 'react'
import { Building2 } from "lucide-react";
const Card = () => {
  return (
        <div className="card">
        
        {/* Top section */}
        <div className="top">
          <span className="status">available</span>
          <span className="price">$55/hr</span>
        </div>

        {/* Profile Image */}
        <div className="image-section">
          <img
            src="..\2026_10_10_23_39_IMG_8019.JPG"
            alt="profile"
          />
        </div>
        <div className="info">
          <h2>Vishal Chouhan</h2>
          <p className="role">Web Developer</p>
          <p className="company"><Building2 strokeWidth={1.25} />JCR Cab</p>
        </div>
        {/* Info */}
        
        {/* Skills */}
        <div className="skills">
          <span>UI</span>
          <span>UX</span>
          <span>photoshop</span>
          <span className="more">+4</span>
        </div>

        {/* Description */}
        <p className="desc">
          Wade is a 32 year old UI/UX designer, with an impressive portfolio behind him.
        </p>

        <hr />

        {/* Button */}
        <button className="btn">VIEW PROFILE</button>
      </div>
  )
}

export default Card