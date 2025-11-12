import React, { useEffect, useState } from 'react';
import './Animal.css';

function Animal() {
  const PET_COUNT = 6;
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPetIndex, setSelectedPetIndex] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [petType, setPetType] = useState('dog'); // 'dog' or 'cat'

  const fallbackImages = {
    dog: 'https://via.placeholder.com/300x200?text=Dog',
    cat: 'https://via.placeholder.com/300x200?text=Cat'
  };

  // Fetch pets
  const fetchPets = async () => {
    setLoading(true);
    try {
      const promises = [];
      for (let i = 0; i < PET_COUNT; i++) {
        let apiURL = petType === 'dog'
          ? 'https://dog.ceo/api/breeds/image/random'
          : 'https://api.thecatapi.com/v1/images/search';

        promises.push(
          fetch(apiURL)
            .then(res => {
              if (!res.ok) throw new Error(`API Error: ${res.status}`);
              return res.json();
            })
            .catch(err => {
              console.error(`Failed to fetch ${petType}:`, err);
              // Return fallback image if API fails
              return petType === 'dog'
                ? { message: fallbackImages.dog }
                : [{ url: fallbackImages.cat }];
            })
        );
      }

      const results = await Promise.all(promises);

      const petData = results.map(data => {
        let image = petType === 'dog' ? data.message : data[0]?.url || fallbackImages[petType];
        let breed = petType === 'dog' ? extractBreed(image) : 'Unknown';
        return {
          image,
          breed,
          name: generatePetName(),
          description: `The ${breed} is friendly, playful, and loyal. Perfect companion for families or pet lovers!`,
          liked: false,
        };
      });

      setPets(petData);
    } catch (err) {
      console.error("Unexpected error fetching pets:", err);
    } finally {
      setLoading(false);
    }
  };

  const extractBreed = (url) => {
    try {
      const parts = url.split('/');
      const breedInfo = parts[parts.indexOf('breeds') + 1];
      const breedName = breedInfo.replace('-', ' ');
      return breedName
        .split(' ')
        .map(b => b.charAt(0).toUpperCase() + b.slice(1))
        .join(' ');
    } catch {
      return 'Unknown';
    }
  };

  const generatePetName = () => {
    const names = ['Buddy', 'Max', 'Bella', 'Charlie', 'Luna', 'Rocky', 'Daisy', 'Milo', 'Coco', 'Oliver'];
    return names[Math.floor(Math.random() * names.length)];
  };

  const toggleLike = (index) => {
    const newPets = [...pets];
    newPets[index].liked = !newPets[index].liked;
    setPets(newPets);
  };

  const nextPet = () => setSelectedPetIndex((prev) => (prev + 1) % pets.length);
  const prevPet = () => setSelectedPetIndex((prev) => (prev - 1 + pets.length) % pets.length);

  useEffect(() => {
    fetchPets();
  }, [petType]);

  return (
    <div className={`pet-container ${darkMode ? 'dark' : ''}`}>
      <div className="top-bar">
        <h1 className="pet-title">🐾 Random Pet Gallery</h1>
        <div className="controls">
          <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
          </button>
          <div className="pet-selector">
            <button onClick={() => setPetType('dog')} className={petType === 'dog' ? 'active' : ''}>Dogs</button>
            <button onClick={() => setPetType('cat')} className={petType === 'cat' ? 'active' : ''}>Cats</button>
          </div>
        </div>
      </div>

      {loading ? (
        <p className="loading">Fetching cute pets for you...</p>
      ) : (
        <div className="pet-grid">
          {pets.map((pet, i) => (
            <div key={i} className="pet-card" onClick={() => setSelectedPetIndex(i)}>
              <img src={pet.image} alt={pet.breed} className="pet-image" />
              <h3 className="pet-name">{pet.name} 🐾</h3>
              <p className="pet-breed">{pet.breed}</p>
              <button
                className={`like-btn ${pet.liked ? 'liked' : ''}`}
                onClick={(e) => { e.stopPropagation(); toggleLike(i); }}
              >
                {pet.liked ? '❤️ Liked' : '🤍 Like'}
              </button>
            </div>
          ))}
        </div>
      )}

      <button className="fetch-btn" onClick={fetchPets}>Show More Pets 🐕🐈</button>

      {/* Modal */}
      {selectedPetIndex !== null && (
        <div className="modal-overlay" onClick={() => setSelectedPetIndex(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={pets[selectedPetIndex].image} alt={pets[selectedPetIndex].breed} className="modal-image" />
            <h2 className="modal-name">{pets[selectedPetIndex].name}</h2>
            <h3 className="modal-breed">{pets[selectedPetIndex].breed}</h3>
            <p className="modal-description">{pets[selectedPetIndex].description}</p>
            <div className="modal-buttons">
              <button onClick={prevPet} className="modal-nav">⬅ Prev</button>
              <button onClick={nextPet} className="modal-nav">Next ➡</button>
              <button onClick={() => setSelectedPetIndex(null)} className="close-btn">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Animal;
