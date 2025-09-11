"use client"

import { Flex, Spinner, Text, Image, Wrap, WrapItem, Badge, AspectRatio, Box, HStack, Group, Icon, SimpleGrid, Button } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

import { FaHourglass } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import Link from "next/link";


export default function MovieDetails(){
    const [loading, setLoading] = useState(true);
    const [movie, setMovie] = useState<any>(null);
    const [watched, setWatched] = useState<boolean | null>(null)
    const [similarsMovies, setSimilarsMovies] = useState<any>(null);
    const params = useParams<{id: string}>()
    const movieId = params.id
    
    useEffect(() => {
        fetchMovie();
        fetchSimilars();
    }, [])

    const formatSeconds = (seconds: number) => {
        if (isNaN(seconds) || seconds < 0) return '00 heures 00 minutes';

        let minuteTime = Math.floor(seconds / 60);
        let hourTime = Math.floor(minuteTime / 60);

        seconds %= 60;
        minuteTime %= 60;

        return (
            `${hourTime.toString().padStart(2, '0')}h ` +
            `${minuteTime.toString().padStart(2, '0')}m `
        );
    }

    const fetchMovie = async () => {
        try {
            const res = await fetch(`http://localhost:8000/movies/${movieId}`, {
                credentials: "include",
            })

            if (res.ok) {
                const data = await res.json();
                setMovie(data)   
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    const fetchSimilars = async () => {
        try {
            const res = await fetch(`http://localhost:8000/movies/similars/${movieId}`, {
                credentials: "include",
            })

            if (res.ok) {
                const data = await res.json();
                
                setSimilarsMovies(data)                          
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {
        const fetchWatched = async () => {            
            try {
                const res = await fetch(`http://localhost:8000/movies/${movieId}/watched`, {
                    credentials: "include"
                })
                if (res.ok) {
                    const data = await res.json()
                    setWatched(data.watched)
                }
                
            } catch (error) {
                console.error(error);
            }
        }
        fetchWatched();
    }, [movieId])






    const addToWatch = async () => {
        try {
            const res = await fetch(`http://localhost:8000/movies/watched/${movieId}`, {
                credentials: "include",
                method: "POST"
            })

            if (res.ok) {
                const data = await res.json()
                setWatched(data.watched)
            }
        } catch (error) {
            console.error(error);
        }
    }

    const deleteToWatch = async () => {        
        try {
            const res = await fetch(`http://localhost:8000/movies/watched/${movieId}`, {
                credentials: "include",
                method: "DELETE"
            })

            if (res.ok) {
                const data = await res.json()                
                setWatched(data.watched)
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

    if (!movie) {
        return (
            <Flex mt="32" w="90%" justify="center" align="center" minH="300px">
                <Text fontSize="lg" color="red.400">Film introuvable</Text>
            </Flex>
        )
    }

    return (
        <Box w="100%" minH="100vh" bg="gray.900">
            <Box
                w="100%" 
                h="50vh"
                bgImage={`url(${movie.backdrop})`}
                bgSize="cover"
                bgPos="center"
                position="relative"
                >
                <Box position="absolute" top="0" left="0" w="100%" h="100%" bg="blackAlpha.600" />
                <Flex position="relative" zIndex="1" h="100%" align="center" justify="center">
                    <Text fontSize="5xl" fontWeight="bold" color="white">
                        {movie.title}
                    </Text>
                </Flex>
            </Box>

            <Flex w="90%" direction="row" p="6" gap="10" mx="auto" mt="8">
                <Image 
                    objectFit="cover"
                    maxW="400px"
                    rounded="md"
                    src={movie.poster ? movie.poster : "https://placehold.co/600x825/cccccc/000000.png?text=No%20Image"}
                    alt={movie.title}
                    shadow="2xl"
                />

                <Flex direction="column" gap="10" maxW="50%">
                    <Wrap minH="2">
                        {movie.genres.map((genre: string, i: number) => (
                            <WrapItem key={i}>
                                <Badge
                                rounded="3xl"
                                fontWeight="bold"
                                bg="gray.800"
                                h="40px"
                                minW="fit"
                                px="4"
                                textAlign="center"
                                fontSize="md"
                                >
                                {genre}
                                </Badge>
                            </WrapItem>
                        ))}
                        <WrapItem>
                            <Badge
                            size="lg"
                            rounded="3xl"
                            colorPalette={watched ? "green" : "red"}
                            h="40px"
                            minW="14"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            >
                            <Icon as={watched ? FaEye : FaEyeSlash} boxSize="20px" />
                            </Badge>
                        </WrapItem>

                    </Wrap>
                    {
                        <>
                            {watched === true && (
                                <Button w="fit" colorPalette="red" variant="subtle" onClick={deleteToWatch}>Suprrimer de la liste des vues</Button>
                            )}

                            {watched === false && (
                                <Button w="fit" colorPalette="green" variant="subtle" onClick={addToWatch}>Ajouter à la liste des films vus</Button>
                            )}

                            {watched === null && (
                                <Button w="fit" colorPalette="blue" variant="subtle" loading>Chargement...</Button>
                            )}

                        </>
                    }
                    <HStack>
                        <Flex align="center" justify="end" gap="2">
                            <Icon size="2xl" color="yellow">
                                <FaStar />
                            </Icon>
                            <Text fontSize="2xl" fontWeight="bold">{(movie.notes.mean).toFixed(1)}</Text>
                        </Flex>
                        <Flex align="center" justify="center" gap="2">
                            <Icon size="xl" color="green.500">
                                <FaHourglass />
                            </Icon>
                            <Text fontSize="2xl" fontWeight="bold">{formatSeconds(movie.length)}</Text>
                        </Flex>
                    </HStack>

                    <Text textStyle="md" color="gray.200">{movie.synopsis}</Text>

                    <AspectRatio maxW="800px" ratio={2}>
                    <iframe
                        src={`https://www.youtube.com/embed/${movie.trailer}`}
                        title="YouTube trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                    </AspectRatio>
                </Flex>
                <Flex flex="1" direction="column" gap="2">
                    <Text fontWeight="bold" color="blue.500">Réalisateur</Text>
                    <Flex direction="column" align="start" justify="center">
                        <Text>{movie.director}</Text>
                        <Image 
                        boxSize="120px"
                        borderRadius="full"
                        fit="cover"
                        alt={movie.direction}
                        src={movie.crew.directors[0].picture}
                        />
                    </Flex>
                </Flex>
            </Flex>
            <Flex direction="column" w="90%" mx="auto" p="2" gap="5" mb="10">
                <Text alignSelf="center" fontWeight="bold" fontSize="2xl">Films Similaires</Text>
                <Flex w="100%" mx="auto" p="4" justify="space-around" overflowX="scroll" overflowY="hidden" gap="3">
                    {similarsMovies && similarsMovies.length > 0 && (
                        similarsMovies.map((sim: any) => (
                            <Link key={sim.movie_id} href={"/movies/" + sim.movie_id }>
                                <Image
                                transition="ease-in-out 0.2s"
                                _hover={{ transform: "scale(1.05)", boxShadow: "xl" }} 
                                alt={sim.movie_title}
                                src={sim.movie.poster ? sim.movie.poster : "https://placehold.co/600x825/cccccc/000000.png?text=No%20Image" }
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