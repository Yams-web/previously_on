"use client"

import { Box, Flex, SimpleGrid, Skeleton } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import MovieCard from "../../../components/MovieCard";
import SkeletonMovieCard from "../../../components/SkeletonMovieCard";

export default function MoviesPage() {
    const [loading, setLoading] = useState(true);
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const res = await fetch("http://localhost:8000/movies", {
                    credentials: "include"
                })

                if (res.ok) {
                    const data = await res.json();
                    setMovies(data);                    
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false)
            }
        }
        fetchMovies();
    }, [])


    const skeletonData = new Array(10).fill(null);


    return (
        <SimpleGrid columns={5} row={2} columnGap={5} rowGap={5} mt="40" w="90%" >
            {
                loading ?
                skeletonData.map((_, i) => (
                    <SkeletonMovieCard key={i}/>
                )) :
                movies.map((movie: any) => (
                    <MovieCard key={movie.id} id={movie.id} title={movie.title} genres={movie.genres} image={movie.poster} note={movie.notes.mean}/>
                ))
            }
        </SimpleGrid>
    ) 
}

