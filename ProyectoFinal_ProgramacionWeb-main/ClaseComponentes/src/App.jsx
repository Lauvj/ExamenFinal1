import { useState } from 'react';
import './App.css';
import Login from './components/Login/Login';
import Dashboar from "./components/dashboar/Dashboar"
import Transacciones from './components/Transacciones/Transacciones';

import { BrowserRouter, Routes, Route } from 'react-router';
function App() {
  const [count, setCount] = useState(0);

  // Importaci\Uffffffffel componente
  return (
    // <>
    //   {/* C\Uffffffffo anterior, valor se llama en Login.jsx */}
    //   <h1> App.js component </h1>
    //   <Login valor={'Hola'} />
    // </>

    <BrowserRouter>
      {/* Contexto de rutas */}
      <Routes>
        {/* Ruta individual */}
        <Route path='/' element={<Login valor='Hii' />} />
        <Route path='/Dashboar' element={<Dashboar />} />
        <Route path="/transacciones" element={<Transacciones />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
