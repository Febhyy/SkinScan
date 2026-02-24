import React, { useState } from 'react';
import { Box, Typography, styled, keyframes, Modal } from '@mui/material';
import { useInView } from 'react-intersection-observer';
import imageSrc from '../assets/FRAMEWORK.drawio.png';
import TeamMembers from './TeamMembers'; // Tambahkan impor ini

const fadeInLeft = keyframes`
  0% {
    opacity: 0;
    transform: translateX(-100%);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
`;

const fadeInRight = keyframes`
  0% {
    opacity: 0;
    transform: translateX(100%);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
`;

const Container = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(4),
  backgroundColor: '#f9f9f9',
}));

const InnerContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'center',
  width: '100%',
  maxWidth: '1280px',
  margin: '0 auto',
  marginTop: theme.spacing(4),
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    textAlign: 'center',
    alignItems: 'center',
  },
}));

const TextContainer = styled(Box)(({ theme, isVisible }) => ({
  flex: 1,
  paddingRight: theme.spacing(8),
  marginBottom: theme.spacing(4),
  marginTop: theme.spacing(4),
  marginLeft: 'auto',
  maxWidth: '600px',
  animation: isVisible ? `${fadeInLeft} 1s ease-out` : 'none',
  opacity: isVisible ? 1 : 0,
  [theme.breakpoints.down('md')]: {
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    paddingBottom: theme.spacing(4),
    marginLeft: 0,
  },
}));

const ImageContainer = styled(Box)(({ theme, isVisible }) => ({
  flex: 1,
  display: 'flex',
  justifyContent: 'flex-start',
  marginTop: theme.spacing(4),
  marginLeft: theme.spacing(4),
  animation: isVisible ? `${fadeInRight} 1s ease-out` : 'none',
  opacity: isVisible ? 1 : 0,
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2),
    marginTop: theme.spacing(4),
    marginLeft: 0,
  },
}));

const Image = styled('img')(({ theme }) => ({
  width: '100%',
  maxWidth: '150px', // Mengurangi ukuran gambar menjadi lebih kecil (2x lebih kecil dari 300px)
  marginLeft: '100px', // Menggeser gambar ke kanan
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  cursor: 'pointer', // Tambahkan cursor pointer untuk menunjukkan bahwa gambar bisa diklik
  [theme.breakpoints.down('md')]: {
    maxWidth: '100%',
    marginLeft: '0', // Reset margin kiri pada layar kecil
  },
}));

const IndentTypography = styled(Typography)(({ theme }) => ({
  textIndent: theme.spacing(4),
  color: '#777',
  textAlign: 'justify',
}));

const FullImageModal = styled('img')({
  width: '100%',
  height: '100%',
  objectFit: 'contain',
});

const Tentang = () => {
  const { ref: textRef, inView: textInView } = useInView({ triggerOnce: true });
  const { ref: imageRef, inView: imageInView } = useInView({ triggerOnce: true });

  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Container>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#FF6F61', marginBottom: '8px' }}>
        Tentang Kami
      </Typography>
      <Typography variant="body2" sx={{ color: '#777', marginBottom: '24px', textAlign: 'center' }}>
        Informasi mengenai proyek dan tujuan kami.
      </Typography>
      <InnerContainer>
        <TextContainer ref={textRef} isVisible={textInView}>
          <IndentTypography variant="body1" paragraph>
            Proyek ini bertujuan untuk mengembangkan sistem yang dapat mengidentifikasi penyakit kulit seperti panu, psoriasis, vitiligo, acne, dan normal dari gambar kulit manusia.
          </IndentTypography>
          <Typography variant="body1" paragraph sx={{ color: '#777', textAlign: 'justify' }}>
            Proyek ini juga berfokus pada mempermudah deteksi dini, memungkinkan tenaga medis dan pasien untuk melakukan deteksi awal penyakit kulit.
          </Typography>
          <Typography variant="body1" paragraph sx={{ color: '#777', textAlign: 'justify' }}>
            Bertujuan meningkatkan kesadaran masyarakat tentang pentingnya perawatan kulit dan deteksi dini penyakit kulit melalui edukasi yang disediakan oleh aplikasi yang dihasilkan, sehingga memberikan kontribusi signifikan dalam bidang kesehatan kulit dan memfasilitasi diagnosa yang lebih cepat dan tepat.
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'flex-start', width: '100%', marginTop: '24px' }}>
            <TeamMembers /> {/* Tambahkan komponen TeamMembers di sini */}
          </Box>
        </TextContainer>
        <ImageContainer ref={imageRef} isVisible={imageInView}>
          <Image src={imageSrc} alt="Skin Condition" onClick={handleOpen} />
        </ImageContainer>
      </InnerContainer>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <FullImageModal src={imageSrc} alt="Skin Condition" />
      </Modal>
    </Container>
  );
};

export default Tentang;
