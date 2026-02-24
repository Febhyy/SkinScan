import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  List,
  ListItem,
  Typography,
  styled,
  ListItemButton,
  ListItemText,
  Button,
  IconButton,
} from '@mui/material';
import { motion } from 'framer-motion';
import logo from '../assets/image-removebg-preview (1) 1.png';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const StyledToolbar = styled(Toolbar)({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  transition: 'top 0.3s',
  backgroundColor: 'rgba(255, 255, 255, 0.5)', // Transparent background
  borderRadius: '50px',
  padding: '0 20px',
  height: '60px', // Tinggi navbar
  boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)', // Shadow untuk efek melayang
});

const ListMenu = styled(List)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 0, // Remove padding
  [theme.breakpoints.up("sm")]: {
    display: "flex",
  },
}));

const Logo = styled('img')({
  height: '40px',
  marginRight: 'auto', // Push the logo to the left
});

const itemList = [
  { text: "BERANDA", section: "header" },
  { text: "TENTANG KAMI", section: "tentang" },
  { text: "JENIS PENYAKIT", section: "penyakit" }, // Mengubah "Penyakit" menjadi "Jenis Penyakit"
  { text: "ARTIKEL", section: "artikel" },
  { text: "CONTACT", section: "contact" },
];

const StyledButton = styled(Button)({
  background: 'linear-gradient(to right, #FF6F61, #FFC1A1)',
  color: '#fff',
  borderRadius: '20px',
  padding: '5px 20px', // Menambah padding horizontal untuk mencegah pemotongan teks
  textTransform: 'none',
  fontWeight: 'bold',
  whiteSpace: 'nowrap', // Mencegah pemotongan teks menjadi dua baris
  marginLeft: 'auto', // Push the button to the right
  transition: 'background 0.3s ease, transform 0.3s ease', // Transisi untuk perubahan background dan transform
  '&:hover': {
    background: 'linear-gradient(to right, #FFC1A1, #FF6F61)', // Oranye gelap saat hover
    color: 'white',
    transform: 'translateY(-3px)',
  }
});

const Navbar = ({ scrollToSection, activeSection }) => {
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);

  const toggleNavbar = () => {
    setIsNavbarVisible(!isNavbarVisible);
  };

  const navbarVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 80, damping: 12 } },
  };

  return (
    <>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={navbarVariants}
      >
        <AppBar
          component="nav"
          position="fixed" // Position sticky to always show navbar
          sx={{
            top: isNavbarVisible ? '10px' : '-100px', // Adjust top margin
            left: '50%',
            transform: 'translateX(-50%)', // Center the navbar horizontally
            backgroundColor: 'rgba(255, 255, 255, 0.5)', // Transparent background
            transition: 'top 0.3s',
            boxShadow: 'none', // Remove shadow
            zIndex: 1300, // Ensure navbar is on top
            borderRadius: '50px',
            width: '90%', // Adjust width as necessary
            maxWidth: '1280px', // Maximum width to center content
          }}
        >
          <StyledToolbar>
            <Box display="flex" alignItems="center" sx={{ marginRight: 'auto' }}>
              <Logo src={logo} alt="SkinScan Logo" />
              <Typography
                variant="h6"
                component="h2"
                sx={{
                  color: '#000000',
                  fontWeight: 'bold',
                  marginLeft: '10px', // Add margin to the left of the logo
                }}
              >
                SkinScan
              </Typography>
            </Box>
            <ListMenu>
              {itemList.map((item) => (
                <ListItem key={item.text} sx={{ padding: '0 10px' }}>
                  <ListItemButton
                    onClick={() => scrollToSection(item.section)}
                    sx={{
                      color: activeSection === item.section ? '#FF6F61' : '#000000',
                      "&:hover": {
                        backgroundColor: 'transparent',
                        color: '#FF6F61',
                      },
                      padding: '0 10px',
                    }}
                  >
                    <ListItemText
                      primary={item.text}
                      sx={{ whiteSpace: 'nowrap', fontWeight: 'bold' }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </ListMenu>
            <StyledButton
              onClick={() => scrollToSection('cek-penyakit')}
            >
              CEK PENYAKIT
            </StyledButton>
            <IconButton
              onClick={toggleNavbar}
              sx={{
                marginLeft: '10px',
                color: '#000000',
              }}
            >
              {isNavbarVisible ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </IconButton>
          </StyledToolbar>
        </AppBar>
      </motion.div>
      <Box
        sx={{
          position: 'fixed',
          top: '10px',
          right: '10px',
          zIndex: 1300,
        }}
      >
        {!isNavbarVisible && (
          <IconButton
            onClick={toggleNavbar}
            sx={{
              color: '#000000',
              backgroundColor: 'rgba(255, 255, 255, 0.5)',
              borderRadius: '50%',
              boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
            }}
          >
            <ExpandMoreIcon />
          </IconButton>
        )}
      </Box>
    </>
  );
}

export default Navbar;