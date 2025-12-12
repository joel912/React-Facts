import React from "react";

function Main() {
  return (
    <main style={{ textAlign: "center" }}>
      <h1 style={{ marginLeft: "100px", marginBottom: "30px" }}>Fun Facts About React! 😎</h1>
      <ul className="Facts" style={{ listStylePosition: "inside", fontSize: "30px" }}>
        <li className="Facts2">Was first released in 2013</li>
        <li className="Facts2">Was originally created by Jordan Walke</li>
        <li className="Facts2">Has well over 200K stars on GitHub</li>
        <li className="Facts2">Is maintained by Meta</li>
        <li className="Facts2">Powers thousands of enterprise apps</li>
      </ul>
    </main>
  );
}

export default Main;
