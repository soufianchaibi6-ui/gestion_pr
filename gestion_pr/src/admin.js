import { useEffect, useState } from "react";
import './admin.css';
import { useNavigate } from 'react-router-dom';

export default function Login(){  
    const navigate = useNavigate();     
    let [error,seterror]=useState()   
    let [email,setemail]=useState()
    let [password,setpassword]=useState()

   
    let Login=()=>{
        fetch('http://127.0.0.1:8000/api/Admin/login',{
            method:'Post',
            headers:{
                'Content-type':'application/json'
            },
            body:JSON.stringify({
                email:email,
                password:password
            })
        })
        .then((res)=>res.json())
        .then((data) => {

        console.log(data.message);

        if (data.admin) {
            navigate('/EspaceAdmin');
        }
        else {
            seterror(data.message || "Email ou mot de passe incorrect");
        }

        })
        .catch((error)=>console.log(error))

    }


  

return (
  <div className="login-page">
    <form className="login-form">
      <h2>Connexion</h2>

      <label>Email</label>
      <input type="email" value={email} onChange={(e) => setemail(e.target.value)} />

      <label>Mot de passe</label>
      <input type="password" value={password} onChange={(e) => setpassword(e.target.value)} />

      <button type="button" onClick={Login}>Connexion</button>
    </form>
  </div>
);
    
} 