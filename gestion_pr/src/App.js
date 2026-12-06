import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from "./admin";
import Ajouter from "./Pc";
import "./Pcs.css";
import EspaceAdmin from './espaceadmin';


export default function Rout(){
  return(
    <BrowserRouter>

    <Routes>
      <Route path='/Login' element={<Login/>}></Route>
      <Route path='/pcs' element={<Ajouter/>}></Route>
      <Route path='/EspaceAdmin' element={<EspaceAdmin/>}></Route>
     
      <Route path='*' element={<Navigate to='/Login' replace/>}></Route>
    </Routes>
    </BrowserRouter>
  );
}