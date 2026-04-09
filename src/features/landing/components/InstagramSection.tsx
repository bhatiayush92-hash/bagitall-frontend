'use client';

import { Box, Typography, Container, Stack, Paper } from '@mui/material';
import Image from 'next/image';
import ScrollReveal from '@/components/common/ScrollReveal';
import { InstagramIcon as Instagram } from '@/components/icons/InstagramIcon';

const accounts = [
  {
    handle: '@bag_it_all._',
    url: 'https://www.instagram.com/bag_it_all._/',
    logo: '/logo-bagitall.jpg',
    description: 'Curated thrift drops',
  },
  {
    handle: '@rekalture',
    url: 'https://www.instagram.com/rekalture',
    logo: '/logo-rekalture.jpg',
    description: 'Upcycled wearable art',
  },
];

export default function InstagramSection() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, backgroundColor: '#faf9f7', textAlign: 'center' }}>
      <Container maxWidth="lg">
        <ScrollReveal>
          <Typography sx={{ display: 'block', mb: 2, color: '#c9a55c', letterSpacing: '0.2em', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>
            Follow the Journey
          </Typography>
          <Typography variant="h3" sx={{ mb: 8, fontFamily: '"Playfair Display", serif', fontWeight: 600 }}>
            On Instagram
          </Typography>
        </ScrollReveal>

        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} justifyContent="center" alignItems="center">
          {accounts.map((acc, i) => (
            <ScrollReveal key={acc.handle} delay={0.15 * i}>
              <Paper
                component="a"
                href={acc.url}
                target="_blank"
                rel="noopener noreferrer"
                elevation={0}
                sx={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  p: { xs: 4, md: 5 }, border: '1px solid #e5e2dc',
                  borderRadius: '20px', textDecoration: 'none', minWidth: '260px',
                  backgroundColor: '#fff',
                  transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                    borderColor: '#c9a55c',
                  },
                }}
              >
                <Box sx={{ width: 80, height: 80, borderRadius: '50%', overflow: 'hidden', mb: 2.5, border: '2px solid #e5e2dc', position: 'relative' }}>
                  <Image src={acc.logo} alt={acc.handle} fill style={{ objectFit: 'cover' }} />
                </Box>
                <Typography variant="h6" sx={{ mb: 0.5, fontWeight: 600, fontSize: '1rem' }}>
                  {acc.handle}
                </Typography>
                <Typography variant="body2" sx={{ color: '#6b7280', mb: 3, fontSize: '0.85rem' }}>
                  {acc.description}
                </Typography>
                <Box sx={{
                  display: 'flex', alignItems: 'center', gap: 1, px: 3, py: 1.5,
                  borderRadius: '8px', backgroundColor: '#0f1419', color: '#fff',
                  fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em',
                  transition: 'all 0.3s',
                  '&:hover': { backgroundColor: '#1a2332' },
                }}>
                  <Instagram size={16} /> Follow
                </Box>
              </Paper>
            </ScrollReveal>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
