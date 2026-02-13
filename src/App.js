import React from "react";
import UserCard from "./UserCard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>User Profiles</h1>

      <div className="card-container">
        <UserCard
          name="Aarav Mehta"
          profession="Software Engineer"
          location="Bangalore, India"
        />

        <UserCard
          name="Sophia Williams"
          profession="UI/UX Designer"
          location="New York, USA"
        />

        <UserCard
          name="Liam Chen"
          profession="Data Analyst"
          location="Singapore"
        />
      </div>
    </div>
  );
}

export default App;
