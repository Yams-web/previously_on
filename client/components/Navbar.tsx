"use client"
import { Toaster, toaster } from "@/components/ui/toaster";
import { Button, Spinner, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [buttonLoading, setButtonLoading] = useState(false);
  const [user, setUser] = useState(null);

  function handleLogin() {
    setButtonLoading(true);
    window.location.href = "http://localhost:8000/auth/login"
    toaster.create({
      title: "Connexion",
      description: "Utilisateur connecté",
      type: "success"
    })
  }

  function handleLogout() {
    const logout = async () => {
      setButtonLoading(true);
      try {
      const res = await fetch("http://localhost:8000/auth/logout", {
        method: "POST",
        credentials: "include",
      })

      if (res.ok) {
        setUser(null);
        toaster.create({
          title: "Déconnexion",
          description: "Utilisateur déconnecté",
          type: "success"
        })
      } else {
        const error = await res.json();
        toaster.create({
          title: "Déconnexion",
          description: error,
          type: "error"
        })
      }
      } catch (error) {
        toaster.create({
          title: "Déconnexion",
          description: error,
          type: "error"
        })
      } finally {
        setButtonLoading(false);
      }
    }
    logout();
  }

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:8000/auth/me", {
          credentials: "include"
        })
  
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          setUser(null);
        }
        
      } catch (error) {
        console.error(error);
      }
    }
    fetchUser();
  }, [])

  return (
    <div className="fixed top-0 left-0">
      <Toaster />
      {!user && (
        <>
          <Button loading={buttonLoading} size="xl" colorPalette="purple" className="border p-2 rounded cursor-pointer" onClick={handleLogin}>Connexion</Button>
        </>
      )}
      {user && (
        <Button size="xl" loading={buttonLoading} colorPalette="red" className="border p-2 rounded cursor-pointer" onClick={handleLogout}>Se déconnecter</Button>
      )}
    </div>
  );
}