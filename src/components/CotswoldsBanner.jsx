import { useState, useEffect } from 'react';
import { Box } from '@chakra-ui/react';

/**
 * Rotating banner of Cotswolds farm images from Unsplash (tagged cotswolds-farm).
 * Images are free to use per Unsplash license.
 */
const BANNER_IMAGES = [
  'https://images.unsplash.com/photo-1712090608414-1dc815d9fa9e?w=1400&q=80', // grassy field with fence - Cotswolds farm
  'https://images.unsplash.com/photo-1639311733240-7ee2922f519a?w=1400&q=80', // farm gate - Cotswolds farm
  'https://images.unsplash.com/photo-1698701321633-0f10df34961e?w=1400&q=80', // aerial view of farm and road - Cotswolds farm
  'https://images.unsplash.com/photo-1630174525253-716c34548253?w=1400&q=80', // wheat field - Cotswolds farm
  'https://images.unsplash.com/photo-1630174524990-034e36228fe7?w=1400&q=80', // farm field - Cotswolds farm
  'https://images.unsplash.com/photo-1568144456462-3f7881a4fb6a?w=1400&q=80', // Cotswold stone farmhouse
  'https://images.unsplash.com/photo-1760299477450-1730f8f7d61e?w=1400&q=80', // sheep grazing, village - Cotswolds farm
  'https://images.unsplash.com/photo-1760299477470-a93208e294f2?w=1400&q=80', // sheep in field overlooking village - Cotswolds farm
];

const ROTATE_MS = 6000;

export function CotswoldsBanner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % BANNER_IMAGES.length);
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <Box
      w="full"
      h={{ base: '140px', md: '200px' }}
      overflow="hidden"
      position="relative"
      bg="gray.800"
    >
      {BANNER_IMAGES.map((src, i) => (
        <Box
          key={src}
          position="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
          bgImage={`url(${src})`}
          bgSize="cover"
          bgPosition="center"
          opacity={i === index ? 1 : 0}
          transition="opacity 1.2s ease-in-out"
        />
      ))}
      <Box
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        h="60%"
        bgGradient="linear(to-t, blackAlpha.700, transparent)"
      />
    </Box>
  );
}
