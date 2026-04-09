'use client';

import { Box, Container, Typography, Paper, Stack } from '@mui/material';
import Link from 'next/link';
import Image from 'next/image';
import ScrollReveal from '@/components/common/ScrollReveal';

export default function GallerySelection() {
  return (
    <Box sx={{ pb: 12, backgroundColor: '#faf9f7', minHeight: '100vh' }}>
      {/* Header */}
      <Box sx={{
        py: { xs: 10, md: 14 }, backgroundColor: '#0f1419', color: '#fff', textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <Box sx={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 50% 0%, rgba(201,165,92,0.08) 0%, transparent 70%)',
        }} />
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal>
            <Typography sx={{ letterSpacing: '0.25em', mb: 2, fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#c9a55c' }}>
              Select Your Drop
            </Typography>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <Typography variant="h2" sx={{ mb: 2, fontFamily: '"Playfair Display", serif', fontWeight: 600, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
              The Gallery
            </Typography>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.05rem' }}>
              Two distinct worlds. One shared philosophy. Choose your collection.
            </Typography>
          </ScrollReveal>
        </Container>
      </Box>

      {/* Cards */}
      <Container maxWidth="lg" sx={{ mt: -4 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>
          {/* REकलture */}
          <ScrollReveal delay={0.1}>
            <Paper
              component={Link} href="/rekalture" elevation={0}
              sx={{
                display: 'block', textDecoration: 'none', height: '100%',
                p: { xs: 4, md: 6 }, backgroundColor: '#0f1419', color: '#fff',
                border: '1px solid rgba(201,165,92,0.15)', borderRadius: '20px',
                transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
                '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 30px 60px rgba(0,0,0,0.25)', borderColor: '#c9a55c' },
              }}
            >
              <Typography sx={{ display: 'inline-block', mb: 4, px: 2, py: 0.5, backgroundColor: 'rgba(201,165,92,0.15)', borderRadius: '20px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '10px', color: '#c9a55c' }}>
                In-House Label
              </Typography>
              <Typography variant="h3" sx={{ mb: 2, fontFamily: '"Playfair Display", serif', fontWeight: 600 }}>REकलture</Typography>
              <Typography sx={{ mb: 5, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
                Upcycled fashion reimagined from discarded fabrics — wearable art with a story stitched in.
              </Typography>
              <Stack spacing={1.5} sx={{ mb: 5 }}>
                {['🧵 Handcrafted Upcycled Art', '♻️ Zero Waste Process', '🎨 Wearable Narratives'].map(f => (
                  <Typography key={f} variant="body2" sx={{ fontWeight: 500, color: 'rgba(255,255,255,0.7)' }}>{f}</Typography>
                ))}
              </Stack>
              <Box sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1, px: 3, py: 1.5,
                borderRadius: '8px', backgroundColor: 'rgba(201,165,92,0.15)', fontWeight: 600,
                fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em',
                border: '1px solid rgba(201,165,92,0.3)', color: '#dfc48a',
                transition: 'all 0.3s', '&:hover': { backgroundColor: 'rgba(201,165,92,0.25)' },
              }}>
                Explore REकलture →
              </Box>
            </Paper>
          </ScrollReveal>

          {/* Thrift */}
          <ScrollReveal delay={0.2}>
            <Paper
              component={Link} href="/thrift" elevation={0}
              sx={{
                display: 'block', textDecoration: 'none', height: '100%',
                p: { xs: 4, md: 6 }, backgroundColor: '#fff',
                border: '1px solid #e5e2dc', borderRadius: '20px',
                transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
                '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', borderColor: '#c9a55c' },
              }}
            >
              <Typography sx={{ display: 'inline-block', mb: 4, px: 2, py: 0.5, backgroundColor: 'rgba(201,165,92,0.1)', borderRadius: '20px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '10px', color: '#a88940' }}>
                Thrift Gallery
              </Typography>
              <Typography variant="h3" sx={{ mb: 2, fontFamily: '"Playfair Display", serif', fontWeight: 600, color: '#1a1a1a' }}>Bag It All</Typography>
              <Typography sx={{ mb: 5, color: '#6b7280', lineHeight: 1.8 }}>
                Handpicked pre-loved pieces — curated for those who believe style should be rare, not repeated.
              </Typography>
              <Stack spacing={1.5} sx={{ mb: 5 }}>
                {['🏷️ 1-of-1 Thrifted Finds', '✅ Only 1 Available Each', '⚡ Claim Before It\'s Gone'].map(f => (
                  <Typography key={f} variant="body2" sx={{ fontWeight: 500, color: '#6b7280' }}>{f}</Typography>
                ))}
              </Stack>
              <Box sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1, px: 3, py: 1.5,
                borderRadius: '8px', backgroundColor: '#0f1419', color: '#fff', fontWeight: 600,
                fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em',
                transition: 'all 0.3s', '&:hover': { backgroundColor: '#1a2332' },
              }}>
                Shop Thrift Drop →
              </Box>
            </Paper>
          </ScrollReveal>
        </Box>

        {/* Tagline */}
        <ScrollReveal delay={0.3}>
          <Box sx={{ mt: 10, textAlign: 'center' }}>
            <Typography variant="h4" sx={{ fontStyle: 'italic', color: '#6b7280', mb: 4, maxWidth: 600, mx: 'auto', lineHeight: 1.6, fontFamily: '"Playfair Display", serif', fontSize: { xs: '1.3rem', md: '1.8rem' } }}>
              &ldquo;Every piece is a conversation between the past and the future.&rdquo;
            </Typography>
            <Box sx={{
              display: 'inline-flex', alignItems: 'center', gap: 2, px: 3, py: 1,
              backgroundColor: '#fff', border: '1px solid #e5e2dc', borderRadius: '50px',
              fontWeight: 600, fontSize: '0.85rem', color: '#1a1a1a',
            }}>
              <span>Bag It All</span>
              <span style={{ color: '#c9a55c' }}>•</span>
              <span>REकलture</span>
            </Box>
          </Box>
        </ScrollReveal>
      </Container>
    </Box>
  );
}
