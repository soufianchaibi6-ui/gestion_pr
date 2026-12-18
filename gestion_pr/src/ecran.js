
import { useState } from "react";
import "./souris.css";
import "./PcPortable.css";
import { useNavigate } from "react-router-dom";

export default function AjouterEcran() {
    let navigate=useNavigate()
    let [nom, setnom] = useState("");
    let [description, setdescription] = useState("");
    let [price, setprice] = useState("");
    let[status,setstatus]=useState("")
    let[type,settype]=useState("")
    let[photo,setphoto]=useState(null)


    let AjouteEcran = (e) => {
        e.preventDefault();
        const ecranData= new FormData();
        ecranData.append('nom',nom)
        ecranData.append('description',description)
        ecranData.append('price',price)
        ecranData.append('status',status)
        ecranData.append('type',type)
        ecranData.append('photo',photo)

        fetch("http://127.0.0.1:8000/api/ecran", {
            method: "POST",          
            body: ecranData
        })
        .then((res) => res.json())
        .then((data) => {
            console.log(data.message);

            if (data.data) {
                setnom("");
                setdescription("");
                setprice("");
                setphoto("null")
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
                    <h2>Ecran Management</h2>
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
                            <h2>Ajouter un Ecran</h2>
                            <p>
                                Remplissez les informations du clavier
                            </p>
                        </div>

                    </div>

                    <form onSubmit={AjouteEcran}>

                        <div className="souris-form-grid">

                            <div className="souris-input-group">
                                <label>Nom du Ecran</label>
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
                                <label>Status</label>
                                <input 
                                    type="text"
                                    placeholder="saisire status"
                                    value={status}
                                    onChange={(e)=>setstatus(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="souris-input-group souris-full">
                                <label>Type</label>
                                <input 
                                    type="text"
                                    placeholder="saisire type"
                                    value={type}
                                    onChange={(e)=>settype(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="souris-input-group souris-full">
                                <label>Photo</label>
                                <input 
                                    type="file"
                                    placeholder="saisire photo"
                                    onChange={(e)=>setphoto(e.target.files[0])}
                                    required
                                />
                            </div>

                        </div>

                        <button type="submit" className="souris-submit-btn">
                            Ajouter le Ecran →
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
