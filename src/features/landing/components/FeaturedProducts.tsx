'use client';

import { Box, Typography, Container } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/common/ScrollReveal';
import ProductCard from '@/components/common/ProductCard';
import { getFeaturedProducts } from '@/data/products';

export default function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <Box component="section" sx={{ py: { xs: 10, md: 14 }, backgroundColor: '#f3f1ed' }}>
      <Container maxWidth="lg">
        <ScrollReveal>
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography sx={{ display: 'block', mb: 2, color: '#c9a55c', letterSpacing: '0.2em', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>
              Latest Drops
            </Typography>
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 600, mb: 2 }}>
              Featured Pieces
            </Typography>
            <Typography sx={{ color: '#6b7280', fontSize: '1rem', maxWidth: 500, mx: 'auto' }}>
              Each piece is one-of-a-kind. When it&apos;s gone, it&apos;s gone forever.
            </Typography>
          </Box>
        </ScrollReveal>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3 }}>
          {featured.map((product, i) => (
            <ScrollReveal key={product.id} delay={0.1 * i}>
              <ProductCard product={product} variant={product.type === 'REKALTURE' ? 'dark' : 'light'} />
            </ScrollReveal>
          ))}
        </Box>

        <ScrollReveal delay={0.4}>
          <Box sx={{ textAlign: 'center', mt: 8 }}>
            <Box component={Link} href="/gallery" className="btn-outline">
              View All Collections →
            </Box>
          </Box>
        </ScrollReveal>
      </Container>
    </Box>
  );
}
