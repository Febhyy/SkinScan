import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import gambar1 from '../assets/gambar1.png';
import gambar2 from '../assets/gambar2.png';
import gambar3 from '../assets/gambar3.png';
import gambar4 from '../assets/gambar4.png';
import gambar5 from '../assets/gambar5.jpg';
import '../styles/Penyakit.css'; // Import CSS file

const images = [
  { src: gambar1, title: "Psoriasis", description: ["Autoimun kronis", "Bercak merah", "Gatal perih", "Kulit kering", "Kuku menebal", "Sendi kaku", "Plak tebal", "Kulit kepala", "Kulit pecah", "Bercak bersisik", "Kering pecah"] },
  { src: gambar2, title: "Jerawat", description: ["Kulit berminyak", "Folikel tersumbat", "Minyak mati", "Komedo papula", "Bintik merah", "Pembengkakan nanah", "Wajah punggung", "Leher dada", "Kulit sensitif", "Bakteri penyebab", "Bekas jerawat"] },
  { src: gambar5, title: "Eczema", description: ["Kulit inflamasi", "Kulit gatal", "Kemerahan gatal", "Kulit menebal", "Kulit bersisik", "Gatal intens", "Lepuhan kerak", "Alergen iritasi", "Kulit pecah", "Kulit kering", "Ruam merah"] },
  { src: gambar3, title: "Vitiligo", description: ["Pigmentasi hilang", "Menjadi putih", "Melanosit hancur", "Bagian tubuh", "Putih menyebar", "Rambut putih", "Stres memicu", "Tidak menular", "Kulit normal", "Bercak besar", "Warna kulit"] },
  { src: gambar4, title: "Normal", description: ["Kulit seimbang", "Tidak berminyak", "Tekstur halus", "Pori kecil", "Air minyak", "Tidak iritasi", "Toleran produk", "Warna merata", "Kulit sehat", "Tidak kering", "Kondisi optimal"] }
];

const Penyakit = () => {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
      transition={{ duration: 0.8 }}
    >
      <Box className="penyakit-container">
        <Typography variant="h4" gutterBottom className="penyakit-title">
          JENIS PENYAKIT
        </Typography>
        <Typography variant="body1" className="penyakit-subtitle">
          Kenali lima jenis penyakit kulit yang umum dan bagaimana cara mengidentifikasi serta mengatasinya.
        </Typography>
        <Box className="container">
          {images.map((image, index) => (
            <motion.div 
              key={index} 
              className="card"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }} // Percepat animasi hover
            >
              <img src={image.src} alt={image.title} />
              <Box className="penyakit-descriptionOverlay">
                <Typography variant="h6" className="penyakit-imageTitle">
                  {image.title}
                </Typography>
                <Box className="penyakit-descriptionContainer">
                  {image.description.map((desc, i) => (
                    <Typography variant="body2" key={i} className="penyakit-description">
                      - {desc}
                    </Typography>
                  ))}
                </Box>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Box>
    </motion.div>
  );
}

export default Penyakit;
