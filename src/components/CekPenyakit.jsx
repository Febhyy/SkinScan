import React, { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import axios from 'axios';
import '../styles/CekPenyakit.css'; // Impor file CSS

const CekPenyakit = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const ngrokUrl = 'https://682e-34-80-150-45.ngrok-free.app'; // Ganti dengan URL ngrok Anda
      const response = await axios.post(`${ngrokUrl}/predict`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      const { label, confidence, predictions } = response.data;

      let predictedLabelName;
      if (label === 0) predictedLabelName = 'Acne';
      else if (label === 1) predictedLabelName = 'Eczema';
      else if (label === 2) predictedLabelName = 'Normal';
      else if (label === 3) predictedLabelName = 'Psoriasis';
      else if (label === 4) predictedLabelName = 'Vitiligo';
      else predictedLabelName = 'Kelas tidak dikenali';

      setPrediction({
        label: predictedLabelName,
        confidence,
        predictions,
      });
    } catch (error) {
      setError('Gagal memprediksi gambar. Pastikan server Flask berjalan dan endpoint `/predict` tersedia.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="Container">
      <Typography variant="h4" gutterBottom><strong>
        Silahkan <span style={{ color: '#fff' }}>Upload foto</span> untuk <span style={{ color: '#fff' }}>Proses Data</span>
        </strong></Typography>
      <Box className="UploadBox">
        <Typography variant="h5" gutterBottom><strong>Upload disini!</strong></Typography>
        <input type="file" onChange={handleFileChange} className="UploadInput"/>
        {imagePreview && <img src={imagePreview} alt="Preview" className="ImagePreview" />}
        <Button
          variant="contained"
          onClick={handleUpload}
          disabled={!selectedFile || loading}
          className="UploadButton"
        >
          {loading ? 'Mengirim...' : 'Upload'}
        </Button>
        {error && <Typography className="ErrorText">{error}</Typography>}
        {prediction && (
          <Box className="PredictionBox">
            <Typography variant="h6" className="PredictionTitle">Hasil Prediksi:</Typography>
            <Typography><strong>Kategori Penyakit:</strong> {prediction.label}</Typography>
            <Typography><strong>Tingkat Akurasi:</strong> {prediction.confidence.toFixed(2)}%</Typography>
            {prediction.label === 'Psoriasis' && (
              <Box>
                <Typography variant="h7">Tentang Psoriasis:</Typography>
                <ul>
                  <li>Psoriasis adalah penyakit autoimun kronis yang menyebabkan sel-sel kulit berkembang biak lebih cepat dari normal.</li>
                  <li>Gejalanya termasuk bercak-bercak merah, tebal, dan bersisik pada kulit.</li>
                  <li>Psoriasis dapat muncul di berbagai bagian tubuh, termasuk siku, lutut, kulit kepala, dan punggung.</li>
                </ul>
              </Box>
            )}
            {prediction.label === 'Acne' && (
              <Box>
                <Typography variant="h7">Tentang Jerawat:</Typography>
                <ul>
                  <li>Jerawat adalah kondisi kulit yang terjadi ketika folikel rambut tersumbat oleh minyak dan sel kulit mati.</li>
                  <li>Gejalanya termasuk komedo, papula, pustula, dan kista.</li>
                  <li>Jerawat biasanya muncul di wajah, leher, punggung, dan bahu.</li>
                </ul>
              </Box>
            )}
            {prediction.label === 'Eczema' && (
              <Box>
                <Typography variant="h7">Tentang Eczema:</Typography>
                <ul>
                  <li>Eczema adalah kondisi kulit inflamasi yang menyebabkan kulit menjadi gatal, merah, kering, dan pecah-pecah.</li>
                  <li>Eczema dapat dipicu oleh berbagai faktor, termasuk alergi dan iritasi.</li>
                </ul>
              </Box>
            )}
            {prediction.label === 'Vitiligo' && (
              <Box>
                <Typography variant="h7">Tentang Vitiligo:</Typography>
                <ul>
                  <li>Vitiligo adalah kondisi kulit di mana bercak-bercak kulit kehilangan pigmentasi.</li>
                  <li>Gejalanya termasuk bercak-bercak putih pada kulit karena penghancuran melanosit.</li>
                  <li>Vitiligo dapat mempengaruhi bagian tubuh mana pun, termasuk wajah, tangan, dan kaki.</li>
                </ul>
              </Box>
            )}
            {prediction.label === 'Normal' && (
              <Box>
                <Typography variant="h7">Kulit Normal:</Typography>
                <ul>
                  <li>Kulit normal adalah jenis kulit yang seimbang, tidak terlalu berminyak atau kering.</li>
                  <li>Memiliki tekstur yang halus dan pori-pori yang tidak terlalu terlihat.</li>
                </ul>
              </Box>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default CekPenyakit;
