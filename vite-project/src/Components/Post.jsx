// import React, { useEffect, useState } from 'react';
// import './Post.css'; // 👈 Link to your CSS file

// function Post() {
//   const [menu, setMenu] = useState([]);

//   useEffect(() => {
//     fetch('https://dummyjson.com/recipes')
//       .then((res) => res.json())
//       .then((data) => setMenu(data.recipes)) // ✅ store fetched data in state
//       .catch((err) => console.error("Error fetching data:", err));
//   }, []);

//   return (
//     <div className="menu-container">
//       <h1 className="menu-title">🍔 Our Special Menu</h1>

//       <div className="menu-grid">
//         {menu.length > 0 ? (
//           menu.map((item, i) => (
//             <div key={i} className="menu-card">
//               <img src={item.image} alt={item.name} className="menu-image" />
//               <h3 className="menu-name">{item.name}</h3>
//               <button className="buy-btn">Buy Now</button>
//             </div>
//           ))
//         ) : (
//           <p className="loading-text">Loading menu items...</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Post;

import React, { useEffect, useState } from 'react';
import './Post.css';

function Post() {
  const DOG_COUNT = 6;
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDogIndex, setSelectedDogIndex] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  // Fetch multiple dogs
  const fetchDogs = async () => {
    setLoading(true);
    try {
      const promises = [];
      for (let i = 0; i < DOG_COUNT; i++) {
        promises.push(fetch('https://dog.ceo/api/breeds/image/random').then(res => res.json()));
      }
      const results = await Promise.all(promises);
      const dogData = results.map((data) => ({
        image: data.message,
        breed: extractBreed(data.message),
        name: generateDogName(),
        description: generateDescription(extractBreed(data.message)),
        liked: false,
      }));
      setDogs(dogData);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching dogs:", err);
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
        .map((b) => b.charAt(0).toUpperCase() + b.slice(1))
        .join(' ');
    } catch {
      return 'Unknown';
    }
  };

  const generateDogName = () => {
    const names = ['Buddy', 'Max', 'Bella', 'Charlie', 'Luna', 'Rocky', 'Daisy', 'Milo', 'Coco', 'Oliver'];
    return names[Math.floor(Math.random() * names.length)];
  };

  const generateDescription = (breed) => {
    return `The ${breed} is friendly, playful, and loyal. Perfect companion for families or dog lovers!`;
  };

  // Toggle like
  const toggleLike = (index) => {
    const newDogs = [...dogs];
    newDogs[index].liked = !newDogs[index].liked;
    setDogs(newDogs);
  };

  useEffect(() => {
    fetchDogs();
  }, []);

  const nextDog = () => {
    setSelectedDogIndex((prev) => (prev + 1) % dogs.length);
  };
  const prevDog = () => {
    setSelectedDogIndex((prev) => (prev - 1 + dogs.length) % dogs.length);
  };

  return (
    <div className={`dog-container ${darkMode ? 'dark' : ''}`}>
      <div className="top-bar">
        <h1 className="dog-title">🐾 Random Dog Gallery</h1>
        <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      {loading ? (
        <p className="loading">Fetching cute dogs for you...</p>
      ) : (
        <div className="dog-grid">
          {dogs.map((dog, i) => (
            <div key={i} className="dog-card" onClick={() => setSelectedDogIndex(i)}>
              <img src={dog.image} alt={dog.breed} className="dog-image" />
              <h3 className="dog-breed">{dog.name} 🐶</h3>
              <p className="dog-breed-small">{dog.breed}</p>
              <button
                className={`like-btn ${dog.liked ? 'liked' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLike(i);
                }}
              >
                {dog.liked ? '❤️ Liked' : '🤍 Like'}
              </button>
            </div>
          ))}
        </div>
      )}

      <button className="dog-btn" onClick={fetchDogs}>
        Show Another Dogs 🐕
      </button>

      {/* Modal */}
      {selectedDogIndex !== null && (
        <div className="modal-overlay" onClick={() => setSelectedDogIndex(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={dogs[selectedDogIndex].image}
              alt={dogs[selectedDogIndex].breed}
              className="modal-image"
            />
            <h2 className="modal-name">{dogs[selectedDogIndex].name}</h2>
            <h3 className="modal-breed">{dogs[selectedDogIndex].breed}</h3>
            <p className="modal-description">{dogs[selectedDogIndex].description}</p>

            <div className="modal-buttons">
              <button onClick={prevDog} className="modal-nav">⬅ Prev</button>
              <button onClick={nextDog} className="modal-nav">Next ➡</button>
              <button onClick={() => setSelectedDogIndex(null)} className="close-btn">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Post;
