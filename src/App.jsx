import Home from './pages/home';
import './css/App.css'
import { Routes, Route } from 'react-router-dom';
import Favorites from './pages/Favorites';
import Navbar from './components/Navbar';

function App(){
  const movie_number =1;
  return(
    <div>
      <Navbar/>
    <main className='main-content'>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/Favorites' element={<Favorites/>}/>
      </Routes>
    </main>
    </div>
  );
}

export default App
