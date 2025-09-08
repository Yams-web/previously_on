"use client"

import { Button, Flex, GridItem, SimpleGrid } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import MovieCard from "../../../components/MovieCard";
import SkeletonMovieCard from "../../../components/SkeletonMovieCard";

export default function MoviesPage() {
    const [loading, setLoading] = useState(true);
    const [movies, setMovies] = useState([]);
    const [page, setPage ] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const moviesPerPage = 20;
    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setLoading(true);
                const res = await fetch(`http://localhost:8000/movies?page=${page}&limit=${moviesPerPage}`, {
                    credentials: "include"
                })

                if (res.ok) {
                    const data = await res.json();
                    if (data.length === 0) {
                        setHasMore(false);
                    } else {
                        setMovies(data);
                    }
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false)
            }
        }
        fetchMovies();
    }, [page])


    const skeletonData = new Array(moviesPerPage).fill(null);


    return (
        <SimpleGrid mb="8" columns={5} row={2} columnGap={5} rowGap={5} mt="32" w="90%">
            {
                loading ?
                skeletonData.map((_, i) => (
                    <SkeletonMovieCard key={i}/>
                )) :
                movies.map((movie: any) => (
                    <MovieCard key={movie.id} id={movie.id} title={movie.title} genres={movie.genres} image={movie.poster} note={movie.notes.mean}/>
                ))
            }
            <GridItem colSpan={{ base: 1, md: 5}} gap={4} mt={6} alignSelf="center">
                <Flex justify="center" gap="10">
                    <Button
                        onClick={() => setPage((page) => Math.max(page - 1, 1))}
                        disabled={page === 1}
                    >
                        Précédent
                    </Button>
                    <Button
                        onClick={() => setPage((page) => page + 1)}
                        disabled={!hasMore}
                    >
                        Suivant
                    </Button>
                </Flex>
            </GridItem>
        </SimpleGrid>
    ) 
}

