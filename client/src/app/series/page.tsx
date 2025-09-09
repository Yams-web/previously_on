"use client"

import { Button, Flex, GridItem, Group, Input, InputGroup, SimpleGrid } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import MovieCard from "../../../components/MovieCard";
import SkeletonMovieCard from "../../../components/SkeletonMovieCard";
import { LuSearch } from "react-icons/lu";
import SeriesCard from "../../../components/SeriesCard";

export default function SeriesPage() {
    const [loading, setLoading] = useState(true);
    const [series, setSeries] = useState([]);
    const [page, setPage ] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [serieSearch, setSerieSearch] = useState("");
    const seriesPerPage = 20;

    const fetchSeries = async () => {
    try {
        setLoading(true);
        const res = await fetch(`http://localhost:8000/series?page=${page}&limit=${seriesPerPage}&search=${serieSearch}`, {
            credentials: "include"
        })

        if (res.ok) {
            const data = await res.json();
            if (data.length === 0) {
                setHasMore(false);
            } else {
                setSeries(data);
            }
        }
    } catch (error) {
        console.error(error);
    } finally {
        setLoading(false)
    }
}

    useEffect(() => {
        fetchSeries();
    }, [page])

    const handleSearch = async () => {
        setPage(1);
        await fetchSeries();
        if (series.length < seriesPerPage) {
            setHasMore(false);
        } else {
            setHasMore(true);
        }
    }
    const skeletonData = new Array(seriesPerPage).fill(null);

    return (
        <SimpleGrid mb="8" columns={5} row={2} columnGap={5} rowGap={5} mt="32" w="90%">
            <GridItem colSpan={{ base: 1, md: 5}} gap={4} mt={6} alignSelf="center">
                <Group attached w="1/2">
                    <InputGroup flex="1" startElement={<LuSearch />}>
                        <Input size="xl" focusRingColor="whiteAlpha.200" placeholder="Recherche un film" value={serieSearch} onChange={(e) => setSerieSearch(e.target.value)}/>
                    </InputGroup>
                    <Button bg="bg.subtle" variant="outline" size="xl" onClick={handleSearch}>Rechercher</Button>
                </Group>
            </GridItem>
            {
                loading ?
                skeletonData.map((_, i) => (
                    <SkeletonMovieCard key={i}/>
                )) :
                series.map((serie: any) => (
                    <SeriesCard key={serie.id} id={serie.id} title={serie.title} genres={serie.genres} image={serie.images.poster} note={serie.notes.mean}/>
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

