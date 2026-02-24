import React, { useState } from 'react';
import { Box, CardContent, CardMedia, Typography, Button, CircularProgress, TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import image1 from '../assets/ketahui-berbagai-cara-menghilangkan-jerawat-dengan-cepat-0-alodokter.jpg';
import image2 from '../assets/image2.jpg';
import image3 from '../assets/image3.jpg';
import image4 from '../assets/image4.jpg';
import image5 from '../assets/image5.jpg';
import image6 from '../assets/image6.jpg';
import { motion } from 'framer-motion'; // Import framer-motion
import { useInView } from 'react-intersection-observer'; // Import useInView
import '../styles/Artikel.css'; // Import CSS file

const articles = [
  { title: "Ketahui Berbagai Cara Menghilangkan Jerawat dengan Cepat - Alodokter", date: "24 Oct, 2021", image: image1, link: "https://www.alodokter.com/ketahui-berbagai-cara-menghilangkan-jerawat-dengan-cepat" },
  { title: "Menghilangkan Jerawat dengan Berbagai Kandungan yang Efektif - Alodokter", date: "24 Oct, 2021", image: image2, link: "https://www.alodokter.com/preferensi-tepat-menghilangkan-jerawat" },
  { title: "Ini Cara Menghilangkan Jerawat dengan Cepat - Alodokter", date: "24 Oct, 2021", image: image3, link: "https://www.alodokter.com/ini-cara-menghilangkan-jerawat-dengan-cepat" },
  { title: "Psoriasis: Penyebab, Gejala, dan Pengobatan - Alodokter", date: "24 Oct, 2021", image: image4, link: "https://www.alodokter.com/psoriasis-penyebab-gejala-dan-pengobatan" },
  { title: "Jerawat Batu di Hidung: Kenali Penyebab dan Cara Menanganinya - Alodokter", date: "24 Oct, 2021", image: image5, link: "https://www.alodokter.com/jerawat-batu-di-hidung-kenali-penyebab-dan-cara-menanganinya" },
  { title: "Jerawat di Dada: Ketahui Penyebab dan Cara Menghilangkannya - Alodokter", date: "24 Oct, 2021", image: image6, link: "https://www.alodokter.com/jerawat-di-dada-ketahui-penyebab-dan-cara-menghilangkannya" },
  { title: "Eczema: Gejala, Penyebab, dan Pengobatan - Alodokter", date: "24 Oct, 2021", image: image1, link: "https://www.alodokter.com/eksim-gejala-penyebab-dan-pengobatan" },
  { title: "Vitiligo: Gejala, Penyebab, dan Pengobatan - Alodokter", date: "24 Oct, 2021", image: image2, link: "https://www.alodokter.com/vitiligo-gejala-penyebab-dan-pengobatan" },
  { title: "Menghilangkan Flek Hitam pada Wajah - Alodokter", date: "24 Oct, 2021", image: image3, link: "https://www.alodokter.com/menghilangkan-flek-hitam-pada-wajah" },
  { title: "Cara Mengatasi Kulit Kering - Alodokter", date: "24 Oct, 2021", image: image4, link: "https://www.alodokter.com/cara-mengatasi-kulit-kering" },
  { title: "Tips Merawat Kulit Berminyak - Alodokter", date: "24 Oct, 2021", image: image5, link: "https://www.alodokter.com/tips-merawat-kulit-berminyak" },
  { title: "Cara Mengatasi Kulit Sensitif - Alodokter", date: "24 Oct, 2021", image: image6, link: "https://www.alodokter.com/cara-mengatasi-kulit-sensitif" },
];

const Artikel = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredCategory, setFilteredCategory] = useState("");
  const articlesPerPage = 6;
  const totalPages = Math.ceil(articles.length / articlesPerPage);

  const handlePrevClick = () => {
    setLoading(true);
    setTimeout(() => {
      setCurrentPage((prev) => Math.max(prev - 1, 0));
      setLoading(false);
    }, 300); // Delay 0.3 detik
  };

  const handleNextClick = () => {
    setLoading(true);
    setTimeout(() => {
      setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
      setLoading(false);
    }, 300); // Delay 0.3 detik
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setCurrentPage(0); // Reset to first page on new search
  };

  const handleCategoryClick = (category) => {
    setFilteredCategory(category);
    setSearchQuery("");
    setCurrentPage(0); // Reset to first page on new category filter
  };

  const filteredArticles = articles.filter(article => 
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (filteredCategory === "" || article.title.toLowerCase().includes(filteredCategory.toLowerCase()))
  );

  const startIdx = currentPage * articlesPerPage;
  const visibleArticles = filteredArticles.slice(startIdx, startIdx + articlesPerPage);

  const { ref, inView } = useInView({
    triggerOnce: true, // Animasi hanya dijalankan sekali
  });

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" p={4} sx={{ backgroundColor: '#fff' }}>
      <Typography variant="h4" className="artikel-title">ARTIKEL</Typography>
      <Typography variant="body1" sx={{ color: '#777', marginBottom: '32px', textAlign: 'center' }}>
        Cari artikel dan temukan solusi dari permasalahan kulitmu.
      </Typography>
      <Box display="flex" justifyContent="space-between" className="artikel-search-container" mb={4}>
        <TextField
          label="Cari Artikel"
          variant="outlined"
          value={searchQuery}
          onChange={handleSearchChange}
          className="artikel-searchField"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <Box className="artikel-category-buttons">
          <Button 
            onClick={() => handleCategoryClick('')}
            className="artikel-categoryButton"
          >
            Semua
          </Button>
          <Button 
            onClick={() => handleCategoryClick('psoriasis')}
            className="artikel-categoryButton"
          >
            Psoriasis
          </Button>
          <Button 
            onClick={() => handleCategoryClick('jerawat')}
            className="artikel-categoryButton"
          >
            Jerawat
          </Button>
          <Button 
            onClick={() => handleCategoryClick('eczema')}
            className="artikel-categoryButton"
          >
            Eczema
          </Button>
          <Button 
            onClick={() => handleCategoryClick('vitiligo')}
            className="artikel-categoryButton"
          >
            Vitiligo
          </Button>
        </Box>
      </Box>
      {loading ? (
        <Box className="artikel-loadingContainer">
          <CircularProgress className="artikel-circularProgress" />
        </Box>
      ) : (
        <Box className="artikel-container" ref={ref}>
          {visibleArticles.map((article, index) => (
            <motion.div
              key={index}
              className="artikel-card"
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              whileHover={{ scale: 1.05 }} // Menambahkan animasi hover untuk membesar
            >
              <CardMedia
                component="img"
                height="200"
                image={article.image}
                alt={article.title}
                className="artikel-image"
              />
              <CardContent className="card-content">
                <Typography gutterBottom variant="h5" component="div" className="artikel-title-text">
                  {article.title}
                </Typography>
                <Box className="artikel-footer">
                  <Typography variant="body2" color="text.secondary" display="flex" alignItems="center">
                    <CalendarTodayIcon sx={{ fontSize: 16, marginRight: 1 }} />
                    {article.date}
                  </Typography>
                  <Button 
                    variant="contained" 
                    href={article.link} 
                    target="_blank"
                    className="artikel-readMoreButton"
                  >
                    Read More
                  </Button>
                </Box>
              </CardContent>
            </motion.div>
          ))}
        </Box>
      )}
      <Box display="flex" justifyContent="center" mt={4} gap={2}>
        <Button 
          variant="contained" 
          onClick={handlePrevClick} 
          disabled={currentPage === 0 || loading} 
          className="artikel-navButton"
        >
          ←
        </Button>
        <Button 
          variant="contained" 
          onClick={handleNextClick} 
          disabled={currentPage >= totalPages - 1 || loading} 
          className="artikel-navButton"
        >
          →
        </Button>
      </Box>
    </Box>
  );
}

export default Artikel;