import React from 'react';
import '../styles/Contact.css';
import instagramIcon from '../assets/instagram.jpg'; // ganti dengan path ikon Instagram
import emailIcon from '../assets/email.jpg'; // ganti dengan path ikon email
import skinScanLogo from '../assets/image-removebg-preview (1) 1.png'; // ganti dengan path logo SkinScan

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="contact-content">
                <div className="text-content">
                    <h1>Contact Us</h1>
                    <div className="about">
                        <p className="subheading">Tetap Terhubung dengan SkinScan</p>
                        <p>Dapatkan informasi terbaru seputar perawatan kulit dan tips kesehatan.</p>
                        <p>Hubungi Kami dengan Klik Icon Di Bawah Ini.</p>
                        <p>
                            <a href="https://instagram.com/febhyydzhny" target="_blank" rel="noopener noreferrer">
                                <img src={instagramIcon} alt="Instagram" className="icon" /> Instagram/febhyydzhny
                            </a>
                        </p>
                        <p>
                            <a href="https://instagram.com/Lingga" target="_blank" rel="noopener noreferrer">
                                <img src={instagramIcon} alt="Instagram" className="icon" /> Instagram/Lingga
                            </a>
                        </p>
                        <p>
                            <a href="mailto:febhy22si@mahasiswa.pcr.ac.id">
                                <img src={emailIcon} alt="Email" className="icon" /> febhy22si@mahasiswa.pcr.ac.id
                            </a>
                        </p>
                        <p>
                            <a href="mailto:lingga22si@mahasiswa.pcr.ac.id">
                                <img src={emailIcon} alt="Email" className="icon" /> lingga22si@mahasiswa.pcr.ac.id
                            </a>
                        </p>
                    </div>
                </div>
                <div className="logo-content">
                    <img src={skinScanLogo} alt="SkinScan Logo" className="skinscan-logo" />
                </div>
            </div>
        </div>
    );
}

export default Contact;
