import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from "./admin";
import Ajouter from "./Pc";
import EspaceAdmin from './espaceadmin';
import Pcportable from './PcPortable';
import Ajouter_article from './ajouterArticle';
import AjouterSouris from './souris';
import AjouterClavier from './clavier';
import AjouterEcran from './ecran';
import Home from './home';


export default function Rout(){
  return(
    <BrowserRouter>

    <Routes>
      <Route path='/Login' element={<Login/>}></Route>
      <Route path='/pcs' element={<Ajouter/>}></Route>
      <Route path='/PcPortable' element={<Pcportable/>}></Route>
      <Route path='/EspaceAdmin' element={<EspaceAdmin/>}></Route>
      <Route path='/AjouterArticle' element={<Ajouter_article/>}></Route>
      <Route path='/Ajoutersouris' element={<AjouterSouris/>}></Route>
      <Route path='/AjouterClavier' element={<AjouterClavier/>}></Route>
      <Route path='/AjouterEcran' element={<AjouterEcran/>}></Route>
      <Route path='/Home' element={<Home/>}></Route>
      <Route path='*' element={<Navigate to='/Login' replace/>}></Route>
    </Routes>
    </BrowserRouter>
  );
}