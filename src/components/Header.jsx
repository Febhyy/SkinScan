import React from 'react';
import { Box, Button, Typography } from "@mui/material";
import { motion } from 'framer-motion';
import headerImg from '../assets/gambar.png';
import '../styles/Header.css'; // Pastikan file CSS diimpor dengan benar

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const rotateScale = {
  hidden: { opacity: 0, rotate: -15, scale: 0.8 },
  show: { opacity: 1, rotate: 0, scale: 1, transition: { duration: 1, ease: "easeOut" } },
};

const parallax = {
  hidden: { y: -50 },
  show: { y: 0, transition: { duration: 1, ease: "easeOut" } },
};

const Header = ({ scrollToSection }) => {
  return (
    <Box className="custom-box" component='header'>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="content-container"
      >
        <motion.div variants={fadeInUp}>
          <Typography
            variant='h2'
            component='h1'
            className="header-title"
          >
            SKINSCAN
          </Typography>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Typography
            variant='p'
            component='p'
            className="header-description description-text"
          >
            Apakah Anda Memiliki Masalah Kulit Seperti Psoriasis, Jerawat, Eczema, Atau Vitiligo?
            Jangan Khawatir! Mulai Deteksi Kulit Anda Secara Akurat Di SkinScan Dengan Teknologi
            Canggih Analisis Mendalam Dan Juga Temukan Solusinya Di Halaman Artikel.
          </Typography>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Button
            className="styled-button"
            variant='contained'
            onClick={() => scrollToSection('cek-penyakit')}
          >
            Cek Penyakit
          </Button>
        </motion.div>
      </motion.div>
      <motion.div
        variants={parallax}
        initial="hidden"
        animate="show"
        className="image-container"
      >
        <motion.img
          src={headerImg}
          alt="headerImg"
          className="header-image"
          variants={rotateScale}
        />
      </motion.div>
    </Box>
  );
}

export default Header;
