
import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom';

import Homepage from './pages/Homepage';
import Artical from './pages/Artical';
import Productpage from './pages/Productpage';
import Shopepage from './pages/Shopepage';

import About2page from './pages/About2page';

function App() {
   return (
      <BrowserRouter>
       
         <Routes>
            
            <Route path='/home' element={<Homepage />} />
            <Route path='/about' element={<About2page />} />
            
           
            <Route path='/article' element={<Artical />} /> 
            <Route path='/shop' element={<Shopepage />} />
             <Route path='/product' element={<Productpage />} />
             
           
            <Route path='/' element={<Homepage />} />
         </Routes>

        
      </BrowserRouter>
   );
}

export default App;