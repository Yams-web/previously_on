"use client"

import { Button, Flex, GridItem, Group, Input, InputGroup, SimpleGrid } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import MovieCard from "../../../components/MovieCard";
import SkeletonMovieCard from "../../../components/SkeletonMovieCard";
import { LuSearch } from "react-icons/lu";

export default function MoviesPage() {
    const [loading, setLoading] = useState(true);
    const [movies, setMovies] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [movieSearch, setMovieSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const moviesPerPage = 20;

    const fetchMovies = async (search: string) => {
        try {
            setLoading(true);
            const res = await fetch(
                `http://localhost:8000/movies?page=${page}&limit=${moviesPerPage}&search=${search}`,
                { credentials: "include" }
            );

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
            setLoading(false);
        }
    };

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(movieSearch);
        }, 500);

        return () => {
            clearTimeout(handler);
        };
    }, [movieSearch]);

    useEffect(() => {
        fetchMovies(debouncedSearch);
    }, [page, debouncedSearch]);

    useEffect(() => {
        setPage(1);
        setHasMore(true);
    }, [debouncedSearch]);

    const skeletonData = new Array(moviesPerPage).fill(null);

    return (
        <SimpleGrid mb="8" columns={5} row={2} columnGap={5} rowGap={5} mt="32" w="90%">
            <GridItem colSpan={{ base: 1, md: 5 }} gap={4} mt={6} alignSelf="center">
                <Group attached w="1/2">
                    <InputGroup flex="1" startElement={<LuSearch />}>
                        <Input
                            size="xl"
                            focusRingColor="whiteAlpha.200"
                            placeholder="Recherche un film"
                            value={movieSearch}
                            onChange={(e) => setMovieSearch(e.target.value)}
                        />
                    </InputGroup>
                    <Button
                        bg="bg.subtle"
                        variant="outline"
                        size="xl"
                        onClick={async () => fetchMovies(movieSearch)}
                    >
                        Rechercher
                    </Button>
                </Group>
            </GridItem>
            {loading
                ? skeletonData.map((_, i) => <SkeletonMovieCard key={i} />)
                : movies.map((movie: any) => (
                      <MovieCard
                          key={movie.id}
                          id={movie.id}
                          title={movie.title}
                          genres={movie.genres}
                          image={movie.poster}
                          note={movie.notes.mean}
                      />
                  ))}
            <GridItem colSpan={{ base: 1, md: 5 }} gap={4} mt={6} alignSelf="center">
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
    );
}
