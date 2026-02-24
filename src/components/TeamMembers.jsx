import React from 'react';
import '../styles/TeamMembers.css'; // Pastikan file CSS diimpor dengan benar

const TeamMembers = () => {
  const members = [
    {
      name: 'Lingga',
      title: 'Frontend',
      image: 'https://via.placeholder.com/100x100/FFA500/FFFFFF?text=L', // Gunakan URL gambar profil online dengan huruf L dan background orange
    },
    {
      name: 'Febhy',
      title: 'Backend',
      image: 'https://via.placeholder.com/100x100/FFA500/FFFFFF?text=F', // Gunakan URL gambar profil online dengan huruf F dan background orange
    },
  ];

  return (
    <div className="team-container">
      {members.map((member, index) => (
        <div className="member" key={index}>
          <div className="tooltip">
            <p className="name">{member.name}</p>
            <p className="title">{member.title}</p>
          </div>
          <img src={member.image} alt={`${member.name}`} />
        </div>
      ))}
    </div>
  );
};

export default TeamMembers;
