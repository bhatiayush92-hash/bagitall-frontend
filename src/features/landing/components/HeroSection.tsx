'use client';

import { Box, Typography, Button, Container, Stack } from '@mui/material';
import Link from 'next/link';
import ScrollReveal from '@/components/common/ScrollReveal';

export default function HeroSection() {
  return (
    <Box
      component="section"
      id="hero"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundImage: 'linear-gradient(to right, rgba(15,20,25,0.88), rgba(15,20,25,0.5)), url("/hero-bg-rk.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Subtle grid overlay */}
      <Box sx={{
        position: 'absolute', inset: 0, opacity: 0.04,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ maxWidth: '780px' }}>
          <ScrollReveal delay={0.1}>
            <Typography sx={{
              display: 'block', color: '#c9a55c', letterSpacing: '0.2em',
              fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', mb: 3,
            }}>
              Wearable Art • Upcycled • One of One
            </Typography>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <Typography
              variant="h1"
              sx={{
                color: '#ffffff',
                fontSize: { xs: '3rem', sm: '4rem', md: '5.5rem' },
                lineHeight: 1.05,
                mb: 4,
                fontFamily: '"Playfair Display", serif',
                fontWeight: 600,
              }}
            >
              Reimagined.<br />
              Reworked.<br />
              <Box component="span" sx={{ color: 'rgba(255,255,255,0.5)', fontStyle: 'italic' }}>
                REकलture.
              </Box>
            </Typography>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <Typography
              sx={{
                color: 'rgba(255,255,255,0.7)',
                fontWeight: 400,
                maxWidth: '540px',
                mb: 6,
                lineHeight: 1.7,
                fontSize: '1.1rem',
              }}
            >
              Discarded fabrics reborn as exclusive wearable art.
              No restocks. No duplicates. Once gone, forever.
            </Typography>
          </ScrollReveal>

          <ScrollReveal delay={0.55}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                component={Link}
                href="/gallery"
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: '#c9a55c',
                  color: '#0f1419',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em',
                  px: 5, py: 1.8,
                  '&:hover': { backgroundColor: '#dfc48a', transform: 'translateY(-2px)', boxShadow: '0 8px 24px rgba(201,165,92,0.3)' },
                  transition: 'all 0.3s',
                }}
              >
                Enter the Gallery
              </Button>
              <Button
                component={Link}
                href="/about"
                variant="outlined"
                size="large"
                sx={{
                  color: '#ffffff',
                  borderColor: 'rgba(255,255,255,0.3)',
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em',
                  px: 5, py: 1.8,
                  '&:hover': { borderColor: '#c9a55c', color: '#c9a55c', backgroundColor: 'rgba(201,165,92,0.05)' },
                  transition: 'all 0.3s',
                }}
              >
                Our Story
              </Button>
            </Stack>
          </ScrollReveal>
        </Box>
      </Container>

      {/* Bottom gradient fade */}
      <Box sx={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px',
        background: 'linear-gradient(to top, #faf9f7, transparent)',
      }} />
    </Box>
  );
}
