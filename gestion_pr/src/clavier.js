
import { useState } from "react";
import "./souris.css";
import { useNavigate } from "react-router-dom";

export default function AjouterClavier() {
    let navigate=useNavigate()
    let [nom, setnom] = useState("");
    let [description, setdescription] = useState("");
    let [price, setprice] = useState("");
    let [status,setstatus]=useState('');
    let [type,settype]=useState('')
    let[photo,setphoto]=useState(null)
    

    let Ajouterclavier = (e) => {
        e.preventDefault();
        const clavierData = new FormData();
        clavierData.append("nom",nom)
        clavierData.append("description",description)
        clavierData.append('price',price)
        clavierData.append("status",status)
        clavierData.append("type",type)
        clavierData.append("photo",photo)

        fetch("http://127.0.0.1:8000/api/clavier", {
            method: "POST",
            body:clavierData
        })
        .then((res) => res.json())
        .then((data) => {
            console.log(data.message);

            if (data.data) {
                setnom("");
                setdescription("");
                setprice("");
                setphoto(null)
                setstatus("")
                settype("")
            }
        })
        .catch((error) => console.log(error));
    };

    return (
        <div className="souris-page">

            {/* SIDEBAR */}
            <div className="souris-left">

                <div className="souris-logo-area">
                    <div className="souris-logo-placeholder">
                        LOGO
                    </div>
                    <h2>Clavier Management</h2>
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


            </div>

            {/* MAIN */}
            <div className="souris-right">

                <div className="souris-form-container">

                    <div className="souris-form-header">

                        <div className="souris-form-icon">
                            ⌨
                        </div>

                        <div>
                            <h2>Ajouter un clavier</h2>
                            <p>
                                Remplissez les informations du clavier
                            </p>
                        </div>

                    </div>

                    <form onSubmit={Ajouterclavier}>

                        <div className="souris-form-grid">

                            <div className="souris-input-group">
                                <label>Nom du clavier</label>
                                <input
                                    type="text"
                                    placeholder="Ex: Logitech G213"
                                    value={nom}
                                    onChange={(e) => setnom(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="souris-input-group">
                                <label>Prix (DH)</label>
                                <input
                                    type="number"
                                    placeholder="Ex: 450"
                                    value={price}
                                    onChange={(e) => setprice(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="souris-input-group souris-full">
                                <label>Description</label>
                                <input
                                    type="text"
                                    placeholder="Description du clavier..."
                                    value={description}
                                    onChange={(e) => setdescription(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="souris-input-group souris-full">
                                <label>status</label>
                                <input 
                                    type="text"
                                    value={status}
                                    onChange={(e)=>setstatus(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="souris-input-group souris-full">
                                <label>Type</label>
                                <input 
                                    type="text"
                                    value={type}
                                    onChange={(e)=>settype(e.target.value)}
                                    required
                                />

                            </div>
                            <div className="souris-input-group souris-full">
                                <label>photo</label>
                                <input 
                                    type="file"
                                    
                                    onChange={(e)=>setphoto(e.target.files[0])}
                                    required                              
                                />

                            </div>


                        </div>

                        <button type="submit" className="souris-submit-btn">
                            Ajouter le clavier →
                        </button>
                        <button type="button"
                                className="portable-back"
                                onClick={() => navigate("/AjouterArticle")}>
                                ← Retour
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}
