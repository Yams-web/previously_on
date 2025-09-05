import { Card, Image, Box, HStack, Badge } from "@chakra-ui/react";

export default function MovieCard({title, id, image, note, genres}: {title: string, id: number, image: string, note: number, genres: string[]}) {
    return (
    <Card.Root 
        _hover={{ transform: "scale(1.05)", boxShadow: "xl" }} 
        rounded="none"
        roundedTop="lg"
        flexDirection="column" 
        overflow="hidden" 
        maxW="xl"
        transition="ease-in-out 0.2s"
    >
        <Image 
            objectFit="cover"
            maxW="full"
            maxH="60"
            src={image ? image : "https://placehold.co/600x825.png"}
            alt={title}
        />
        <Box>
            <Card.Body>
                <Card.Title>{title}</Card.Title>
                <HStack>
                    {
                        genres.map((genre) => (
                            <Badge>{genre}</Badge>
                        ))
                    }
                </HStack>
            </Card.Body>
        </Box>
    </Card.Root>
    )
}