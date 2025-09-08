import { Box, VStack, Skeleton } from "@chakra-ui/react";

export default function SkeletonMovieCard() {
  return (
    <Box
      w="330px"
      borderRadius="md"
      overflow="hidden"
      bg="gray.700"
      color="white"
      boxShadow="lg"
    >
      <Skeleton height="300px" width="100%" />

      <VStack align="start" gap={2} p={3}>
        <Skeleton height="20px" width="80%" />
        <Skeleton height="20px" width="60%" />
      </VStack>
    </Box>
  );
}
