// import React from 'react';
// //import Comp1 from './comp1';
// function comp1({count,type}) {
//   return (
//     <div>
//       <h1>The count is : {count}</h1>
//       <h1>The type is : {type}</h1>
//     </div>
//   );
// };

// export default comp1

// import React from 'react';
// const Greeting = () => {
//   return (
//     <div>
//       <h2>Hello, John!</h2>
//       <p>Welcome to our website. Today is Sunday, January 15, 2023.</p>
//     </div>
//   );
// };
// export default Greeting;

// import React from 'react';
// import './assets/css/App.css';
// import Greeting from './components/Greeting';

// function App() {
//   return (
//     <div className="App">
//       <Greeting />
//     </div>
//   );
// }
// export default App;

// import React from 'react';
// import LightSwitch from './components/LightSwitch';
// //import './App.css'; // Optional: for basic global styles

// function App() {
//   return (
//     <div className="App">
//       {/* The LightSwitch component handles all its own state and logic */}
//       <LightSwitch />
//     </div>
//   );
// }

// export default App;

// import React, { useState } from 'react';
// import lightOnImage from '../assets/images/lighton.png';
// import lightOffImage from '../assets/images/lightoff.png';
// //import './LightSwitch.css'; // Import the CSS file

// const LightSwitch = () => {
//   const [isLit, setIsLit] = useState(false);

//   const toggleLight = () => {
//     setIsLit(!isLit);
//   };

//   const greetingMessage = isLit ? 'Good morning! Have a good day' : 'Good night! Sweet dreams';
//   const buttonText = isLit ? 'Turn off' : 'Turn on';
//   const containerClass = isLit ? 'light-on-container' : 'light-off-container';

//   return (
//     <div className={containerClass}>
//       <header>
//         <h1>{greetingMessage}</h1>
//       </header>
//       <main>
//         <img src={isLit ? lightOnImage : lightOffImage} alt="Light status" />
//         <button onClick={toggleLight}>{buttonText}</button>
//       </main>
//     </div>
//   );
// };

// export default LightSwitch;
