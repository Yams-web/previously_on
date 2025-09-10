"use client"

import { Flex, Spinner, Text, Image, Wrap, WrapItem, Badge, AspectRatio, Box, HStack, Group, Icon, SimpleGrid, StackSeparator } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { FaHourglass } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import Link from "next/link";
import { log } from "console";


export default function SerieDetails(){
    const [loading, setLoading] = useState(true);
    const [serie, setSerie] = useState<any>(null);
    const [similarsSeries, setSimilarsSeries] = useState<any>(null);
    const params = useParams<{id: string}>()
    const serieId = params.id
    
    useEffect(() => {
        fetchSeries();
        fetchSimilars();
    }, [])

    const formatMinutes = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
    };

    const fetchSeries = async () => {
        try {
            const res = await fetch(`http://localhost:8000/series/${serieId}`, {
                credentials: "include",
            })

            if (res.ok) {
                const data = await res.json();
                setSerie(data)   
                console.log(data);                       
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    const fetchSimilars = async () => {
        try {
            const res = await fetch(`http://localhost:8000/series/similars/${serieId}`, {
                credentials: "include",
            })

            if (res.ok) {
                const data = await res.json();
                
                setSimilarsSeries(data)  
                console.log(data);
                                        
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <Flex mt="32" w="90%" justify="center" align="center" minH="300px">
                <Spinner size="xl" color="purple.400"/>
                <Text ml="4" fontSize="lg" fontWeight="medium">Chargement...</Text>
            </Flex>
        )
    }

    if (!serie) {
        return (
            <Flex mt="32" w="90%" justify="center" align="center" minH="300px">
                <Text fontSize="lg" color="red.400">Série introuvable</Text>
            </Flex>
        )
    }

    return (
        <Box w="100%" minH="100vh" bg="gray.900">
            <Box
                w="100%" 
                h="50vh"
                bgImage={`url(${serie.images.banner})`}
                bgSize="cover"
                bgPos="center"
                position="relative"
                >
                <Box position="absolute" top="0" left="0" w="100%" h="100%" bg="blackAlpha.600" />
                <Flex position="relative" zIndex="1" h="100%" align="center" justify="center">
                    <Text fontSize="5xl" fontWeight="bold" color="white">
                        {serie.title}
                    </Text>
                </Flex>
            </Box>

            <Flex w="90%" direction="row" p="6" gap="10" mx="auto" mt="8">
                <Image 
                    objectFit="cover"
                    maxW="400px"
                    rounded="md"
                    src={serie.images.poster ? serie.images.poster : "https://placehold.co/600x825/cccccc/000000.png?text=No%20Image"}
                    alt={serie.title}
                    shadow="2xl"
                />

                <Flex direction="column" gap="10" maxW="50%">
                    <Wrap minH="2">
                        {Object.values(serie.genres).map((genre: any, i) => (
                            <WrapItem key={i}>
                            <Badge px="4" py="2" rounded="3xl" fontWeight="bold" bg="gray.800">
                                {genre}
                            </Badge>
                            </WrapItem>
                        ))}
                    </Wrap>

                    <HStack>
                        <Flex align="center" justify="end" gap="2">
                            <Icon size="2xl" color="yellow">
                                <FaStar />
                            </Icon>
                            <Text fontSize="2xl" fontWeight="bold">{(serie.notes.mean).toFixed(2)}</Text>
                        </Flex>
                        <Flex align="center" justify="center" gap="2">
                            <Icon size="xl" color="green.500">
                                <FaHourglass />
                            </Icon>
                            <Text fontWeight="bold" fontSize="2xl">{formatMinutes(Number(serie.length))} par épisode</Text>
                        </Flex>
                    </HStack>
                    <HStack separator={<StackSeparator />}>
                        <Text>{serie.episodes} épisodes</Text>
                        <Text>{serie.creation} </Text>
                    </HStack>

                    <Text textStyle="md" color="gray.200">{serie.description}</Text>

                    <Wrap mt={4} >
                    {serie.seasons_details.map((season: { number: number; episodes: number }) => (
                        <WrapItem key={season.number}>
                        <Flex
                            direction="column"
                            align="center"
                            justify="center"
                            bg="gray.800"
                            p={3}
                            px={6}
                            borderRadius="md"
                            boxShadow="md"
                            minW="100px" // largeur minimale pour que ça reste uniforme
                        >
                            <Text fontWeight="bold" color="white" fontSize="md">
                            Saison {season.number}
                            </Text>
                            <Text color="gray.300" fontSize="sm">
                            {season.episodes} épisodes
                            </Text>
                        </Flex>
                        </WrapItem>
                    ))}
                    </Wrap>

                </Flex>
                {serie.showrunner && (
                <Flex direction="column" gap="2">
                    <Text fontWeight="bold" color="blue.500">Réalisateur</Text>
                    <Flex direction="column" align="start" justify="center">
                    <Text>{serie.showrunner.name}</Text>
                    {serie.showrunner.picture && (
                        <Image 
                        boxSize="120px"
                        borderRadius="full"
                        fit="cover"
                        alt={serie.showrunner.name}
                        src={serie.showrunner.picture}
                        />
                    )}
                    </Flex>
                </Flex>
                )}
            </Flex>
            <Flex direction="column" w="90%" mx="auto" p="2" gap="5" mb="10">
                <Text alignSelf="center" fontWeight="bold" fontSize="2xl">Séries Similaires</Text>
                <Flex w="100%" mx="auto" p="4" justify="space-around" overflowX="scroll" overflowY="hidden" gap="3">
                    {similarsSeries && similarsSeries.length > 0 && (
                        similarsSeries.map((sim: any) => (
                            <Link key={sim.show_id} href={"/series/" + sim.show_id }>
                                <Image
                                transition="ease-in-out 0.2s"
                                _hover={{ transform: "scale(1.05)", boxShadow: "xl" }} 
                                alt={sim.show_title}
                                src={sim.show.images.poster ? sim.show.images.poster : "https://placehold.co/600x825/cccccc/000000.png?text=No%20Image" }
                                maxW="300px"
                                rounded="lg"
                                />
                            </Link>
                        ))
                    )}
                </Flex>
            </Flex>
        </Box>
    );


}