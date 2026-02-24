import React from 'react';
import { Box, Typography, styled } from '@mui/material';

const FooterContainer = styled(Box)({
  backgroundColor: '#FFFFFF',
  color: '#000000',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '50px',
  width: '100%',
  marginTop: 'auto',
});

const FooterText = styled(Typography)({
  color: '#000000',
  fontSize: '14px',
});

const Footer = () => {
  return (
    <FooterContainer>
      <FooterText>
        Copyright SkinScan 2024. Kelompok 15.
      </FooterText>
    </FooterContainer>
  );
}

export default Footer;
