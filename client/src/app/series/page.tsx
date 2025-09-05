"use client"

import { Flex } from "@chakra-ui/react";
import { useState } from "react";

export default function SeriesPage() {
    const [loading, setLoading] = useState(true);


    return (
        <Flex mt="20" w="90%" alignContent="center">
            Series
        </Flex>
    )
}