"use client"

import { Box, Button, Card, Flex, Image, Link, SimpleGrid, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"

export default function ProfilPage() {
    const [movies, setMovies] = useState([]);
    const [series, setSeries] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchMovies();
        fetchSeries();
    }, []);

    

    const fetchMovies = async () => {
        try {
            const res = await fetch(`http://localhost:8000/movies/watched/list`, {
                credentials: "include",
            })

            if (res.ok) {
                const data = await res.json();
                setMovies(data["movies"]);
            }
        } catch (error) {
            console.error(error);
        }
    }

    const fetchSeries = async () => {
        try {
            const res = await fetch(`http://localhost:8000/series/watched/list`, {
                credentials: "include",
            })

            if (res.ok) {
                const data = await res.json();
                console.log(data);
                setSeries(data["shows"]);
                
            }
        } catch (error) {
            console.error(error);
        }
    }



    return (
        <Box mt="32" mx="auto" p={6} w="90%" minH="100vh">
            <Flex mb={6}>
                <Text fontWeight="bold" fontSize="4xl">Films vus</Text>
            </Flex>

            {movies.length === 0 ? (
                <Text color="gray.500">Aucun film vu pour l’instant.</Text>
            ) : (
                <Flex
                w="100%"
                gap={5}
                overflowX="auto"
                py={4}
                >
                {movies.map((movie: any) => (
                    <Card.Root
                    key={movie.id}
                    shadow="md"
                    overflow="hidden"
                    flexShrink={0}
                    w="400px"
                    >
                    {movie.poster && (
                        <Image
                        src={movie.poster}
                        alt={movie.title}
                        objectFit="cover"
                        h="300px"
                        w="100%"
                        />
                    )}
                    <Card.Body>
                        <Text fontWeight="bold" fontSize="lg">
                        {movie.title}
                        </Text>
                        {movie.production_year && (
                        <Text fontSize="sm" color="gray.500">
                            {movie.production_year}
                        </Text>
                        )}
                    </Card.Body>
                    <Card.Footer>
                        <Link href={"/movies/" + movie.id}>
                        <Button
                            px="3"
                            py="2"
                            bg="teal.500"
                            _hover={{ bg: "teal.600" }}
                            fontWeight="bold"
                            rounded="sm"
                            loading={loading}
                            onClick={() => setLoading(true)}
                        >
                            Détails
                        </Button>
                        </Link>
                    </Card.Footer>
                    </Card.Root>
                ))}
                </Flex>
            )}

            <Flex mb={6}>
                <Text fontWeight="bold" fontSize="4xl">Séries vus</Text>
            </Flex>

            {series.length === 0 ? (
                <Text color="gray.500">Aucune séries vu pour l’instant.</Text>
            ) : (
                <Flex
                w="100%"
                gap={5}
                overflowX="auto"
                py={4}
                >
                {series.map((serie: any) => (
                    <Card.Root
                    key={serie.id}
                    shadow="md"
                    overflow="hidden"
                    flexShrink={0}
                    w="400px"
                    >
                    {serie.images.poster && (
                        <Image
                        src={serie.images.poster}
                        alt={serie.title}
                        objectFit="cover"
                        h="300px"
                        w="100%"
                        />
                    )}
                    <Card.Body>
                        <Flex direction="column" gap="2">
                            <Text fontWeight="bold" fontSize="lg">
                            {serie.title}
                            </Text>
                            {serie.userVisited.remaining === 0 ? 
                                <Text>
                                    Série fini
                                </Text> : 
                                <Text>
                                    Prochain épisode : {serie.userVisited.next.code} 
                                </Text>
                            }
                            <Text>
                                {serie.userVisited.next.title}
                            </Text>
                        </Flex>
                    </Card.Body>
                    <Card.Footer>
                        <Link href={"/series/" + serie.id}>
                        <Button
                            px="3"
                            py="2"
                            bg="teal.500"
                            _hover={{ bg: "teal.600" }}
                            fontWeight="bold"
                            rounded="sm"
                            loading={loading}
                            onClick={() => setLoading(true)}
                        >
                            Détails
                        </Button>
                        </Link>
                    </Card.Footer>
                    </Card.Root>
                ))}
                </Flex>
            )}
        </Box>
    )
}