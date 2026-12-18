
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EspaceAdmin.css";
import "./PcPortable.css";


export default function Pcportable() {

    const navigate = useNavigate();

    let [NOM, setnom] = useState("");
    let [CPU, setcpu] = useState("");
    let [GPU, setgpu] = useState("");
    let [RAM, setram] = useState("");
    let [Stockage, setstockage] = useState("");
    let [Ecran, setEcran] = useState("");
    let [Battrie, setBattrie] = useState("");
    let [Price, setPrice] = useState("");
    let [status,setstatus]=useState("")
    let [type,settype]=useState("")
    let [photo,setphoto]=useState(null)

    const ajou = (e) => {
        e.preventDefault();
        const pcPortable=new FormData() ;
        pcPortable.append("NOM",NOM)
        pcPortable.append("CPU",CPU)
        pcPortable.append("GPU",GPU)
        pcPortable.append("RAM",RAM)
        pcPortable.append("Stockage",Stockage)
        pcPortable.append("Ecran",Ecran)
        pcPortable.append("Battrie",Battrie)
        pcPortable.append("Price",Price)
        pcPortable.append("status",status)
        pcPortable.append("type",type)
        pcPortable.append("photo",photo)

        fetch("http://127.0.0.1:8000/api/PcPortable", {
            method: "POST",
            body:pcPortable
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
                setEcran("");
                setBattrie("");
                setPrice("");
            }
        })
        .catch(error => alert(error.message));
    };

    return (
        <div className="admin-dashboard">

            {/* SIDEBAR */}
            <aside className="admin-sidebar">

                <div className="admin-logo">
                    <div className="admin-logo-box">
                        LOGO
                    </div>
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

            {/* FORMULAIRE */}
            <main className="admin-main">

                <div className="admin-header">
                    <div>
                        <h1>Ajouter PC Portable</h1>
                        <p>Remplissez les informations du PC portable.</p>
                    </div>

                    
                </div>

                <div className="admin-welcome">
                    <h2>Informations du matériel</h2>
                    <p>
                        Entrez les caractéristiques du PC portable
                        pour l'ajouter à votre stock.
                    </p>
                </div>

                <div className="portable-form">

                    <form onSubmit={ajou}>

                        <div className="portable-grid">

                            <div className="input-group">
                                <label>Nom du PC</label>
                                <input type="text" value={NOM}
                                    onChange={e => setnom(e.target.value)}
                                    placeholder="HP Pavilion" required />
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
                                <label>Ecran</label>
                                <input type="text" value={Ecran}
                                    onChange={e => setEcran(e.target.value)}
                                    placeholder="15.6 pouces" required />
                            </div>

                            <div className="input-group">
                                <label>Batterie</label>
                                <input type="text" value={Battrie}
                                    onChange={e => setBattrie(e.target.value)}
                                    placeholder="5000 mAh" required />
                            </div>

                            <div className="input-group">
                                <label>Price (DH)</label>
                                <input type="number" value={Price}
                                    onChange={e => setPrice(e.target.value)}
                                    placeholder="8500" required />
                            </div>
                            <div className="input-group">
                                <label>Status </label>
                                <input type="text" value={status}
                                    onChange={e => setstatus(e.target.value)}
                                    placeholder="status" required />
                            </div>
                            <div className="input-group">
                                <label>Type</label>
                                <input type="text" value={type}
                                    onChange={e => settype(e.target.value)}
                                    placeholder="type" required />
                            </div>
                            <div className="input-group">
                                <label>Photo</label>
                                <input type="file" 
                                    onChange={e => setphoto(e.target.files[0])}
                                    placeholder="choisir une photo" required />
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
    );
}
