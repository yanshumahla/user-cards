import React from "react";
import "./UserCard.css";

function UserCard({ name, profession, location }) {
  return (
    <div className="user-card">
      <h2>{name}</h2>
      <p>Profession: {profession}</p>
      <p>Location: {location}</p>
    </div>
  );
}

export default UserCard;
