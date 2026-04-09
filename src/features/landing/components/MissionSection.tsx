'use client';

import { Box, Typography, Container, Button, Stack } from '@mui/material';
import Link from 'next/link';
import ScrollReveal from '@/components/common/ScrollReveal';

export default function MissionSection() {
  const values = ['Absolute Scarcity', 'Zero Greenwashing', 'Real Sustainability', 'Authentic Stories'];

  return (
    <Box component="section" sx={{ py: { xs: 10, md: 14 }, backgroundColor: '#faf9f7', textAlign: 'center' }}>
      <Container maxWidth="md">
        <ScrollReveal>
          <Typography sx={{ display: 'block', mb: 2, color: '#c9a55c', letterSpacing: '0.2em', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>
            Our Mission
          </Typography>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Typography variant="h2" sx={{ mb: 4, fontSize: { xs: '2rem', md: '3.5rem' }, fontFamily: '"Playfair Display", serif', fontWeight: 600 }}>
            Fashion That Gives Back.<br />
            <Box component="em" sx={{ fontStyle: 'italic', color: '#6b7280' }}>Not Takes Away.</Box>
          </Typography>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <Typography sx={{ mb: 6, color: '#6b7280', fontSize: '1.1rem', lineHeight: 1.8, maxWidth: '640px', mx: 'auto' }}>
            The fashion industry is the world&apos;s second-largest polluter.
            We&apos;re on a mission to change that — one curated, 1-of-1 drop at a time.
          </Typography>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <Stack direction="row" spacing={1.5} flexWrap="wrap" justifyContent="center" useFlexGap sx={{ mb: 6 }}>
            {values.map((v, i) => (
              <Box key={i} sx={{
                display: 'flex', alignItems: 'center', gap: 1.5, px: 2.5, py: 1,
                border: '1px solid #e5e2dc', borderRadius: '50px', backgroundColor: '#fff',
                transition: 'all 0.3s',
                '&:hover': { borderColor: '#c9a55c', transform: 'translateY(-2px)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' },
              }}>
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#c9a55c' }} />
                <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '0.85rem' }}>{v}</Typography>
              </Box>
            ))}
          </Stack>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <Button component={Link} href="/gallery" variant="contained" size="large"
            sx={{ backgroundColor: '#0f1419', color: '#fff', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.08em', px: 5, py: 1.8, '&:hover': { backgroundColor: '#1a2332', transform: 'translateY(-2px)', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }, transition: 'all 0.3s' }}>
            Enter the Gallery →
          </Button>
        </ScrollReveal>
      </Container>
    </Box>
  );
}
