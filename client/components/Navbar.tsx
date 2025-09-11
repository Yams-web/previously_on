"use client"
import { Toaster, toaster } from "@/components/ui/toaster";
import { Box, Button, Flex, Icon, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";


export default function Navbar() {
  const [buttonLoading, setButtonLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const router = useRouter();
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
        router.push("/");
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
      } finally {
        setLoadingUser(false);
      }
    }
    fetchUser();
  }, [])

  return (
    <Box zIndex="20" position="fixed" top="0" w="90%" alignSelf="center" px="8" py="3" borderBottomRadius="3xl">
      <Flex align="center" justify="space-between">
        <Flex align="end" gap="8">
          <Flex gap="3" align="center">
            <Image 
              src="/Logo.svg" 
              alt="Logo previously_on"
              width="60"
              height="60"
              style={{ height: "auto"}}
            />
            <Link href="/">
              <Text textStyle="2xl" fontWeight="bold" >Previously_on</Text>
            </Link>
          </Flex>
          <Flex gap="6">
            <Link href="/movies">
              <Text textStyle="xl" className="hover:opacity-50">Films</Text>
            </Link>
            <Link href="/series">
              <Text textStyle="xl" className="hover:opacity-50">Series</Text>
            </Link>
          </Flex>
        </Flex>

        <Toaster />
        <Box className="flex items-center gap-3">
          {!loadingUser ? (
                !user ? (
                <Button 
                  loading={buttonLoading} 
                  borderRadius="2xl"
                  size="xl" 
                  colorPalette="purple" 
                  className="border p-2 rounded cursor-pointer" 
                  onClick={handleLogin}
                >
                  Connexion
                </Button>
                ) : (
                  <>
                <Link href="/profil">
                  <Icon size="2xl" color="green.500">
                    <FaUser />
                  </Icon>
                </Link>
                <Button 
                  borderRadius="2xl"
                  size="xl" 
                  loading={buttonLoading} 
                  colorPalette="red" 
                  className="border p-2 rounded cursor-pointer" 
                  onClick={handleLogout}
                >
                  Se déconnecter
                </Button>
                </>
                )
              ) : (
                <Button loading={true} borderRadius="2xl">
                  Chargement...
                </Button>
            )}
        </Box>
      </Flex>
    </Box>
  );
}