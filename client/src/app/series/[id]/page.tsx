"use client"

import { Flex, Spinner, Text, Image, Wrap, WrapItem, Badge, AspectRatio, Box, HStack, Group, Icon, SimpleGrid, StackSeparator, Button, Card } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { FaHourglass } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";


export default function SerieDetails(){
    const [loading, setLoading] = useState(true);
    const [serie, setSerie] = useState<any>(null);
    const [showSeason, setShowSeason] = useState<number>(1)
    const [episodes, setEpisodes] = useState([])
    const params = useParams<{id: string}>()
    const serieId = params.id
    
    useEffect(() => {
        fetchSeries();
        fetchEpisodes();
    }, [showSeason])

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
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }


    const fetchEpisodes =  async () => {
        try {
            const res = await fetch(`http://localhost:8000/series/episodes/${serieId}?season=${showSeason}`, {
                credentials: "include",
            })

            if (res.ok) {
                const data = await res.json();                
                setEpisodes(data)
            }
        } catch (error) {
            console.error(error);
        }
    }

    const displaySeason = async (seasonNumber: number) => {
        setShowSeason(seasonNumber);
    }


    const addToWatch = async (episodeId: number, season: number) => {
        try {
            const res = await fetch(`http://localhost:8000/series/watched/${episodeId}`, {
                credentials: "include",
                method: "POST"
            })

            if (res.ok) {
                const data = await res.json()                
                setShowSeason(season)
                await fetchEpisodes();
            }
        } catch (error) {
            console.error(error);
        }
    }

    const deleteToWatch = async (episodeId: number, season: number) => {        
        try {
            const res = await fetch(`http://localhost:8000/series/watched/${episodeId}`, {
                credentials: "include",
                method: "DELETE"
            })

            if (res.ok) {
                const data = await res.json()                
                setShowSeason(season)
                await fetchEpisodes();
            }
        } catch (error) {
            console.error(error);
        }
    }

    const markSeasonsAsView = async (season: number, totalEpisodes: number) => {
        try {
            const res = await fetch(`http://localhost:8000/series/watched/season/${serieId}/${season}?totalEpisodes=${totalEpisodes}`, {
                credentials: "include",
                method: "POST"
            })

            if (res.ok) {
                const data = await res.json();
                setShowSeason(season);
                await fetchEpisodes();                
            }
        } catch (error) {
            console.error(error);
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
                            <Text fontSize="2xl" fontWeight="bold">{(serie.notes.mean).toFixed(1)}</Text>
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
                            <Card.Root>
                                <Card.Body>
                                    <Card.Title>
                                        <Flex direction="column" >
                                            <Text fontWeight="bold" fontSize="md">
                                            Saison {season.number}
                                            </Text>
                                            <Text fontSize="sm">
                                            {season.episodes} épisodes
                                            </Text>
                                        </Flex>
                                    </Card.Title>
                                </Card.Body>
                                <Card.Footer>
                                    <Flex direction="row" gap="2">
                                        <Button h="fit" py="2" size="xs" colorPalette="teal" variant="solid"  onClick={() => displaySeason(season.number)}>Afficher</Button>
                                        <Button h="fit" py="2" size="xs" colorPalette="teal" variant="solid"  onClick={() => markSeasonsAsView(season.number, season.episodes)}>Marquer comme vu</Button>
                                    </Flex>
                                </Card.Footer>
                            </Card.Root>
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

            <Flex
            w="90%"
            mx="auto"
            p="6"
            overflowX="auto"
            gap="6"
            >
            {episodes.map((ep: any) => (
                <Card.Root
                key={ep.id}
                width="280px"
                shadow="md"
                bg="gray.700"
                color="white"
                _hover={{ shadow: "xl", transform: "scale(1.05)" }}
                transition="all 0.2s"
                flexShrink={0}
                >
                <Card.Body>
                    <Card.Title fontSize="lg" fontWeight="bold" mb="2">
                        <Flex justify="space-between">
                            <Text>
                                {ep.code}
                            </Text>
                                <Badge
                                size="lg"
                                rounded="3xl"
                                colorPalette={ep.user.seen === true ? "green" : "red"}
                                h="40px"
                                minW="14"
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                                >
                                <Icon as={ep.user.seen === true ? FaEye : FaEyeSlash} boxSize="20px" />
                                </Badge>
                        </Flex>
                    </Card.Title>
                    <Text fontSize="md" color="gray.300">
                    {ep.title}
                    </Text>
                </Card.Body>

                <Card.Footer justifyContent="flex-end">
                    {
                        <>
                            {ep.user.seen === true && (
                                <Button w="fit" colorPalette="red" variant="subtle" onClick={() => deleteToWatch(ep.id, ep.season)}>Suprimer de la liste des vues</Button>
                            )}

                            {ep.user.seen === false && (
                                <Button w="fit" colorPalette="green" variant="subtle" onClick={() => addToWatch(ep.id, ep.season)}>Ajouter à la liste des episodes vus</Button>
                            )}
                        </>
                    }
                </Card.Footer>
                </Card.Root>
            ))}
            </Flex>

        </Box>
    );


}