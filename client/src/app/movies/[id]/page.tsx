"use client"

import { Flex } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function MovieDetails(){

    const params = useParams<{id: string}>()

    console.log(params);
    
    const [movie, setMovie] = useState([]);

    useEffect(() => {

    }, [])


    return (
        <Flex mt="32" w="90%" bg="blue">
            details
        </Flex>
    )
}