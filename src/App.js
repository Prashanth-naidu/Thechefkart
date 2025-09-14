import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './components/Home';
import Ingredient from './components/Ingredient';

function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route exact path="/" element={<Home />}/>
        <Route exact path= "/ingredients/:id" element={<Ingredient />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
