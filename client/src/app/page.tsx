"use client"

import { useEffect, useState } from "react";

export default function Home() {
  const [hello, setHello] = useState("");
  useEffect(() => {
    
  })


  function handleLogin() {
    const login = async () => {
      window.location.href = "http://localhost:8000/auth/login"
    } 
    login();
  }

  return (
    <div className="h-screen flex items-center justify-center">
      <button className="border p-2 rounded cursor-pointer" onClick={handleLogin}>Connexion</button>
    </div>
  );
}
