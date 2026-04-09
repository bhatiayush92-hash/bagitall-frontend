'use client';

import { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Typography, Box, IconButton,
  Container, Drawer, List, ListItemText, ListItemButton,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Image from 'next/image';
import Link from 'next/link';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Our Story', path: '/our-story' },
  { label: 'Thrift', path: '/thrift' },
  { label: 'REकलture', path: '/rekalture' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: scrolled ? 'rgba(250, 249, 247, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : 'none',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ justifyContent: 'space-between', height: { xs: 64, md: 80 } }}>
          {/* Desktop Left Links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4, flex: 1 }}>
            {navLinks.slice(0, 3).map((link) => (
              <Box
                key={link.label}
                component={Link}
                href={link.path}
                sx={{
                  color: scrolled ? '#1a1a1a' : 'white',
                  textDecoration: 'none',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  transition: 'all 0.3s',
                  position: 'relative',
                  '&:hover': { color: '#c9a55c' },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -4,
                    left: 0,
                    width: 0,
                    height: '1.5px',
                    backgroundColor: '#c9a55c',
                    transition: 'width 0.3s',
                  },
                  '&:hover::after': { width: '100%' },
                }}
              >
                {link.label}
              </Box>
            ))}
          </Box>

          {/* Logo Center */}
          <Box
            component={Link}
            href="/"
            sx={{
              display: 'flex', alignItems: 'center', gap: 1.5,
              textDecoration: 'none', mx: { xs: 0, md: 4 },
            }}
          >
            <Box sx={{
              width: 42, height: 42, borderRadius: '50%', overflow: 'hidden',
              border: scrolled ? '2px solid rgba(0,0,0,0.1)' : '2px solid rgba(255,255,255,0.3)',
              transition: 'border-color 0.3s',
            }}>
              <Image src="/logo-bagitall.jpg" alt="Bag It All" width={42} height={42} style={{ objectFit: 'cover' }} priority />
            </Box>
            <Typography variant="h6" sx={{
              fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: '1.2rem',
              color: scrolled ? '#1a1a1a' : 'white', letterSpacing: '0.03em',
              transition: 'color 0.3s',
            }}>
              Bag It All
            </Typography>
          </Box>

          {/* Desktop Right Links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4, flex: 1, justifyContent: 'flex-end' }}>
            {navLinks.slice(3).map((link) => (
              <Box
                key={link.label}
                component={Link}
                href={link.path}
                sx={{
                  color: scrolled ? '#1a1a1a' : 'white',
                  textDecoration: 'none',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  transition: 'all 0.3s',
                  position: 'relative',
                  '&:hover': { color: '#c9a55c' },
                  '&::after': {
                    content: '""', position: 'absolute', bottom: -4,
                    left: 0, width: 0, height: '1.5px',
                    backgroundColor: '#c9a55c', transition: 'width 0.3s',
                  },
                  '&:hover::after': { width: '100%' },
                }}
              >
                {link.label}
              </Box>
            ))}
          </Box>

          {/* Mobile Menu Icon */}
          <IconButton
            size="large"
            onClick={() => setMobileOpen(true)}
            sx={{ display: { md: 'none' }, color: scrolled ? '#1a1a1a' : 'white' }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: '100%', maxWidth: 380, bgcolor: '#faf9f7' } }}
      >
        <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: '1.1rem' }}>
            Bag It All
          </Typography>
          <IconButton onClick={() => setMobileOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ px: 2 }}>
          {navLinks.map((link) => (
            <ListItemButton
              key={link.label}
              component={Link}
              href={link.path}
              onClick={() => setMobileOpen(false)}
              sx={{ py: 2, borderBottom: '1px solid rgba(0,0,0,0.06)' }}
            >
              <ListItemText
                primary={link.label}
                primaryTypographyProps={{
                  fontSize: '1.1rem', fontWeight: 500, color: '#1a1a1a',
                  letterSpacing: '0.02em',
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
