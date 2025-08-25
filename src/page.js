import React from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";


export default function Page() {
  const navigate = useNavigate();

  return (
    <div>
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>🛒 success manager (Remote)</h2>
        <button 
          onClick={() => navigate("/")}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          ← Back to Homepage
        </button>
      </div>
      
    
    </div>
  );
}