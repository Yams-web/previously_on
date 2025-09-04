"use client"
import { Toaster, toaster } from "@/components/ui/toaster";
import { Text, Flex, Group, Button, Box } from "@chakra-ui/react";
import { useState } from "react";

export default function LandingPage() {
  const [buttonLoading, setButtonLoading] = useState(false);
  function handleLogin() {
    setButtonLoading(true);
    window.location.href = "http://localhost:8000/auth/login"
    toaster.create({
      title: "Connexion",
      description: "Utilisateur connecté",
      type: "success"
    })
  }

  return (
    <Flex h="100vh" align="center" >
      <Flex gap="3" w="100%" p="32" mb="28" direction="column" h="fit" align="center" bg="rgba(139, 92, 246, 0.2)">
        <Toaster />
        <Text textStyle="5xl" fontWeight="bold">Bienvenue</Text>
        <Flex direction="column" gap="2" justify="center" align="center">
          <Text textStyle="4xl">Retrouve tous tes films et séries préférés.</Text>
          <Text fontSize="2xl" color="purple.400">
            Suis facilement les sorties, les épisodes et ne manque jamais tes favoris.
          </Text>
          <Button loading={buttonLoading} onClick={handleLogin} alignSelf="center" size="xl" fontWeight="bold" colorPalette="purple">
              Rejoins-nous vite !
          </Button>
        </Flex>
      </Flex>
    </Flex>
  )
}