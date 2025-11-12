
import './App.css';

import { Routes, Route } from 'react-router-dom';


//Pages
import HomePage from './Pages/HomePage/HomePage.js';
import AboutPage from './Pages/AboutPage/AboutPage.js';

//components
import NavPage from './Components/NavPage/NavPage.js';


function App() {
  return (
    <div className='App'>
      <header>
        <NavPage/>
      </header>
      <h1>
        Welcome to React DOM
        <Routes>
          
          <Route path='/' element={<HomePage />} />
          <Route path='/AboutPage' element={<AboutPage />} />

        </Routes>
      </h1>
    </div>
  );
}

export default App;
