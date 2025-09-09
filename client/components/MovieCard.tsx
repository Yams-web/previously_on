import { Card, Image, Box, HStack, Badge, Button, Icon, Flex, Text, Wrap, WrapItem } from "@chakra-ui/react";
import Link from "next/link";
import { useState } from "react";
import { IoStarSharp } from "react-icons/io5";

export default function MovieCard({title, id, image, note, genres}: {title: string, id: number, image: string, note: number, genres: string[]}) {
    const [loading, setLoading] = useState(false);
    return (
    <Card.Root 
        bg="gray.800"
        _hover={{ transform: "scale(1.05)", boxShadow: "xl" }} 
        rounded="none"
        roundedTop="lg"
        flexDirection="column" 
        height="520px"
        transition="ease-in-out 0.2s"
    >
        <Image 
            objectFit="cover"
            maxW="full"
            maxH="64"
            src={image ? image : "https://placehold.co/600x825/cccccc/000000.png?text=No%20Image"}
            alt={title}
        />
        <Flex direction="column" flex="1" justify="space-around">
            <Card.Body gap="3">
                <Card.Title fontWeight="medium" fontSize="lg" truncate>{title}</Card.Title>
                <Wrap minH="2" >
                    {
                        genres.map((genre, i) => (
                            <WrapItem key={i}>
                                <Badge color="purple.500" size="md">{genre}</Badge>
                            </WrapItem>
                        ))
                    }
                </Wrap>
                <Flex gap={1}>
                    {[...Array(5)].map((none, i) => (
                        <Icon
                            as={IoStarSharp}
                            key={i}
                            color={i < note ? "yellow.400" : "white"}
                        />
                    ))}
                </Flex>
            </Card.Body>
            <Card.Footer alignSelf="end">
                <Link href={"/movies/" + id}>
                    <Button px="3" py="2" bg="teal.500" _hover={{ bg: "teal.600" }} fontWeight="bold" rounded="sm" loading={loading} onClick={() => setLoading(true)}>Détails</Button>
                </Link>
            </Card.Footer>
        </Flex>
    </Card.Root>
    )
}