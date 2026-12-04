import { useState } from "react";

export default function Ajouter(){
    let[NOM,setnom]=useState()
    let[CPU,setcpu]=useState()
    let[GPU,setgpu]=useState()
    let[RAM,setram]=useState()
    let[Stockage,setstockage]=useState()
    let[Carte_mere,setCarte_mere]=useState()
    let[PSU,setpsu]=useState()
    let[Price,setprice]=useState()
    let ajou=()=>{
        fetch('http://127.0.0.1:8000/api/ajouter',{
            method:'Post',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify({
                NOM:NOM,
                CPU:CPU,
                GPU:GPU,
                RAM:RAM,
                Stockage:Stockage,
                Carte_mere:Carte_mere,
                PSU:PSU,
                Price:Price,
            })
        })
        .then((res)=>res.json())
        .then((data)=>{alert(data.message)})
        .catch((error)=>{alert(error)})
    }


    return <form>
        Nom:<input type="text" value={NOM} onChange={(e)=>setnom(e.target.value)}/>
        CPU:<input type="text" value={CPU} onChange={(e)=>setcpu(e.target.value)}/>
        GPU;<input type="text" value={GPU} onChange={(e)=>setgpu(e.target.value)}/>
        RAM:<input type="text" value={RAM} onChange={(e)=>setram(e.target.value)}/>
        Stackage:<input type="text" value={Stockage} onChange={(e)=>setstockage(e.target.value)}/>
        Carte mere:<input type="text" value={Carte_mere} onChange={(e)=>setCarte_mere(e.target.value)}/>
        PSU:<input type="text" value={PSU} onChange={(e)=>setpsu(e.target.value)}/>
        Price:<input type="text" value={Price} onChange={(e)=>setprice(e.target.value)}/>
        <button type="button" onClick={ajou}>Ajouter</button>

    
    </form>
}