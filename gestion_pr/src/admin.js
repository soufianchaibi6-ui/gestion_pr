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
        .then((data)=>{alert(data.message)},
        navigate('/pcs')
    )
        .catch((error)=>alert(error))

    }


  

    return <form>
        email<input type="email" value={email} onChange={(e)=>setemail(e.target.value)}/><br/>
        mot de pass<input type="password" value={password} onChange={(e)=>setpassword(e.target.value)}/><br/>
        <button type="button" onClick={Login}>connection</button>
    </form>
    
} 