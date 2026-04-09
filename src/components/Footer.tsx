'use client';

import { Box, Container, Typography, Stack } from '@mui/material';
import Link from 'next/link';
import { InstagramIcon as Instagram } from '@/components/icons/InstagramIcon';

export default function Footer() {
  return (
    <Box component="footer" sx={{ backgroundColor: '#0f1419', color: '#ffffff', pt: { xs: 10, md: 14 }, pb: 6 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr 2fr' }, gap: { xs: 6, md: 4 } }}>
          {/* Brand */}
          <Box>
            <Typography variant="h5" sx={{ mb: 2, fontFamily: '"Playfair Display", serif', fontWeight: 700 }}>
              Bag It All
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', maxWidth: 280, mb: 3, lineHeight: 1.8 }}>
              Curating rare finds and crafting wearable art from discarded fabrics. No restocks. No duplicates.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box component="a" href="https://www.instagram.com/bag_it_all._/" target="_blank" rel="noopener noreferrer"
                sx={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s', '&:hover': { borderColor: '#c9a55c', backgroundColor: 'rgba(201,165,92,0.1)' } }}>
                <Instagram size={18} color="rgba(255,255,255,0.7)" />
              </Box>
            </Box>
          </Box>

          {/* Explore */}
          <Box>
            <Typography variant="overline" sx={{ display: 'block', mb: 3, color: '#c9a55c', letterSpacing: '0.15em', fontSize: '11px' }}>
              Explore
            </Typography>
            <Stack spacing={2}>
              {[
                { label: 'Thrift Collection', path: '/thrift' },
                { label: 'REकलture', path: '/rekalture' },
                { label: 'Gallery', path: '/gallery' },
              ].map(l => (
                <Box key={l.label} component={Link} href={l.path}
                  sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', '&:hover': { color: '#c9a55c' }, transition: 'color 0.3s' }}>
                  {l.label}
                </Box>
              ))}
            </Stack>
          </Box>

          {/* Company */}
          <Box>
            <Typography variant="overline" sx={{ display: 'block', mb: 3, color: '#c9a55c', letterSpacing: '0.15em', fontSize: '11px' }}>
              Company
            </Typography>
            <Stack spacing={2}>
              {[
                { label: 'About Us', path: '/about' },
                { label: 'Our Story', path: '/our-story' },
                { label: 'Contact', path: '/contact' },
              ].map(l => (
                <Box key={l.label} component={Link} href={l.path}
                  sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', '&:hover': { color: '#c9a55c' }, transition: 'color 0.3s' }}>
                  {l.label}
                </Box>
              ))}
            </Stack>
          </Box>

          {/* Newsletter */}
          <Box>
            <Typography variant="overline" sx={{ display: 'block', mb: 3, color: '#c9a55c', letterSpacing: '0.15em', fontSize: '11px' }}>
              Stay Updated
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)', mb: 3, lineHeight: 1.7 }}>
              Follow us on Instagram for drop announcements and behind-the-scenes.
            </Typography>
            <Box component="a" href="https://www.instagram.com/bag_it_all._/" target="_blank" rel="noopener noreferrer"
              sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1, px: 3, py: 1.5,
                backgroundColor: 'rgba(201,165,92,0.15)', border: '1px solid rgba(201,165,92,0.3)',
                borderRadius: '8px', color: '#dfc48a', fontSize: '0.85rem', fontWeight: 600,
                transition: 'all 0.3s', textDecoration: 'none',
                '&:hover': { backgroundColor: 'rgba(201,165,92,0.25)' },
              }}>
              <Instagram size={16} /> Follow @bag_it_all._
            </Box>
          </Box>
        </Box>

        <Box sx={{ mt: 10, pt: 4, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} Bag It All. All Rights Reserved.
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.75rem', fontStyle: 'italic' }}>
            Made for you. Once.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
