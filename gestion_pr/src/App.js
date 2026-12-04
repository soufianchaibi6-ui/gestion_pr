import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from "./admin";
import Ajouter from "./Pc";

export default function Rout(){
  return(
    <BrowserRouter>

    <Routes>
      <Route path='/Login' element={<Login/>}></Route>
      <Route path='/pcs' element={<Ajouter/>}></Route>
      <Route path='*' element={<Navigate to='/Login' replace/>}></Route>
    </Routes>
    </BrowserRouter>
  );
}