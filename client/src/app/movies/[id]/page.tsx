"use client"

import { Flex, Spinner, Text, Image, Wrap, WrapItem, Badge } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function MovieDetails(){
    const [loading, setLoading] = useState(true);
    const [movie, setMovie] = useState<any>(null);

    const params = useParams<{id: string}>()
    const movieId = params.id
    
    useEffect(() => {
        fetchMovie();
    }, [])

    const fetchMovie = async () => {
        try {
            const res = await fetch(`http://localhost:8000/movies/${movieId}`, {
                credentials: "include",
            })

            if (res.ok) {
                const data = await res.json();
                setMovie(data)   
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

    if (!movie) {
        return (
            <Flex mt="32" w="90%" justify="center" align="center" minH="300px">
                <Text fontSize="lg" color="red.400">Film introuvable</Text>
            </Flex>
        )
    }

    return (
        <Flex mt="32" w="90%" direction="row" p="6" gap="8">
            <Image 
                objectFit="cover"
                maxW="fit"
                sizes="6"
                rounded="md"
                src={movie.poster ? movie.poster : "https://placehold.co/600x825/cccccc/000000.png?text=No%20Image"}
                alt={movie.title}
            />
            <Flex direction="column">
                <Text textStyle="7xl" fontWeight="bold">{movie.title}</Text>
                <Wrap minH="2" >
                    {
                        movie.genres.map((genre: string, i: number) => (
                            <WrapItem key={i}>
                                <Badge color="purple.700" rounded="full" size="lg" fontWeight="bold">{genre}</Badge>
                            </WrapItem>
                        ))
                    }
                </Wrap>
                <Text textStyle="md">{movie.synopsis}</Text>
            </Flex>
        </Flex>
    )
}