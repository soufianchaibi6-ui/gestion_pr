
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import "./Pcs.css";
import "./EspaceAdmin.css";


export default function Ajouter() {
    let navigate=useNavigate()
    let [NOM, setnom] = useState("");
    let [CPU, setcpu] = useState("");
    let [GPU, setgpu] = useState("");
    let [RAM, setram] = useState("");
    let [Stockage, setstockage] = useState("");
    let [Carte_mere, setCarte_mere] = useState("");
    let [PSU, setpsu] = useState("");
    let [Price, setprice] = useState("");
    let [status,setstatus]=useState("")
    let [type,settype]=useState("")
    let [photo,setphoto]=useState(null)


    const ajou = (e) => {
        e.preventDefault();
        const pcData=new FormData();
        pcData.append("NOM",NOM)
        pcData.append("CPU",CPU)
        pcData.append("GPU",GPU)
        pcData.append("RAM",RAM)
        pcData.append("Stockage",Stockage)
        pcData.append("Carte_mere",Carte_mere)
        pcData.append("PSU",PSU)
        pcData.append("Price",Price)
        pcData.append("status", status);
        pcData.append("type", type);
        pcData.append("photo", photo);
        

        fetch('http://127.0.0.1:8000/api/ajouter', {
            method: 'POST',
            body:pcData
        })
        .then(res => res.json())
        .then(data => {
            console.log(data.message);
            if (data.data) {
                setnom("");
                setcpu("");
                setgpu("");
                setram("");
                setstockage("");
                setCarte_mere("");
                setpsu("");
                setprice("");
                setstatus("")
                setstatus("")
                settype("")
                setphoto(null)
            }

        })
        .catch(error => alert(error));
    };


    return (
    <div className="admin-dashboard">

        {/* SIDEBAR */}
        <aside className="admin-sidebar">

            <div className="admin-logo">
                <div className="admin-logo-box">LOGO</div>
                <h2>PC Management</h2>
            </div>

            <div className="admin-profile">
                <div className="admin-avatar">A</div>
                <div>
                    <h4>Administrateur</h4>
                    <p>Gestion des articles</p>
                </div>
            </div>

            <div className="admin-menu">
                <button onClick={() => navigate("/EspaceAdmin")}>
                    <span>⌂</span> Dashboard
                </button>

                <button onClick={() => navigate("/AjouterArticle")}>
                    <span>＋</span> Articles
                </button>

                <button onClick={() => navigate("/Login")}>
                    <span>↪</span> Déconnexion
                </button>
            </div>

            <div className="admin-footer">
                Administration Panel © 2026
            </div>

        </aside>

        {/* MAIN */}
        <main className="admin-main">

            <div className="admin-header">
                <div>
                    <h1>Ajouter PC Fixe</h1>
                    <p>Remplissez les informations du PC fixe.</p>
                </div>

                
            </div>

            <div className="admin-welcome">
                <h2>Informations du matériel</h2>
                <p>
                    Entrez les caractéristiques du PC
                    pour l'ajouter à votre stock.
                </p>
            </div>

            {/* FORMULAIRE */}
            <div className="portable-form">

                <form onSubmit={ajou}>

                    <div className="portable-grid">

                        <div className="input-group">
                            <label>Nom du PC</label>
                            <input type="text" value={NOM}
                                onChange={e => setnom(e.target.value)}
                                placeholder="Nom du PC" required />
                        </div>

                        <div className="input-group">
                            <label>CPU</label>
                            <input type="text" value={CPU}
                                onChange={e => setcpu(e.target.value)}
                                placeholder="Intel Core i7" required />
                        </div>

                        <div className="input-group">
                            <label>GPU</label>
                            <input type="text" value={GPU}
                                onChange={e => setgpu(e.target.value)}
                                placeholder="RTX 4060" required />
                        </div>

                        <div className="input-group">
                            <label>RAM</label>
                            <input type="text" value={RAM}
                                onChange={e => setram(e.target.value)}
                                placeholder="16 GB" required />
                        </div>

                        <div className="input-group">
                            <label>Stockage</label>
                            <input type="text" value={Stockage}
                                onChange={e => setstockage(e.target.value)}
                                placeholder="512 GB SSD" required />
                        </div>

                        <div className="input-group">
                            <label>Carte mère</label>
                            <input type="text" value={Carte_mere}
                                onChange={e => setCarte_mere(e.target.value)}
                                placeholder="ASUS B550" required />
                        </div>

                        <div className="input-group">
                            <label>PSU</label>
                            <input type="text" value={PSU}
                                onChange={e => setpsu(e.target.value)}
                                placeholder="650W" required />
                        </div>

                        <div className="input-group">
                            <label>Price (DH)</label>
                            <input type="number" value={Price}
                                onChange={e => setprice(e.target.value)}
                                placeholder="12000" required />
                        </div>
                        <div className="input-group">
                            <label>Status </label>
                            <input type="text" value={status}
                                onChange={e => setstatus(e.target.value)}
                                placeholder="saisire status" required />
                        </div>
                        <div className="input-group">
                            <label>Type</label>
                            <input type="text" value={type}
                                onChange={e => settype(e.target.value)}
                                placeholder="saisire type" required />
                        </div>
                        <div className="input-group">
                            <label>Photo</label>
                            <input type="file" 
                                onChange={e => setphoto(e.target.files[0])}
                                placeholder="Ajouter photo" required />
                        </div>
                        

                    </div>

                    <div className="portable-actions">

                        <button type="submit" className="portable-submit">
                            Ajouter le PC →
                        </button>

                        <button type="button"
                            className="portable-back"
                            onClick={() => navigate("/AjouterArticle")}>
                            ← Retour
                        </button>

                    </div>

                </form>

            </div>

        </main>
    </div>
)
}
