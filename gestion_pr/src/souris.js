
import { useState } from "react";
import "./souris.css";
import "./EspaceAdmin.css";
import "./PcPortable.css";
import { useNavigate } from "react-router-dom";



export default function AjouterSouris() {
    let navigate=useNavigate()

    let [nom, setnom] = useState("");
    let [description, setdescription] = useState("");
    let [price, setprice] = useState("");
    let [type,settype]=useState("")
    let [status,setstatus]=useState("")
    let [photo,setphoto]=useState(null)

    const Ajousouris = (e) => {
        e.preventDefault();
        const sourisData= new FormData()
        sourisData.append("nom",nom)
        sourisData.append("description",description)
        sourisData.append("price",price)
        sourisData.append("type",type)
        sourisData.append("status",status)
        sourisData.append("photo",photo)

        fetch('http://127.0.0.1:8000/api/souri', {
            method: 'POST',
            body: sourisData
            
        })
        .then(res => res.json())
        .then(data => {
            alert(data.message)

            if (data.data) {
                setnom("")
                setdescription("")
                setprice("")
                setstatus("")
                settype("")
                setphoto(null)
            }
        })
        .catch(error => console.log(error));
    };

    return (
        
        <div className="souris-page">


            {/* SIDEBAR */}
            <aside className="souris-left">
                

                <div className="souris-logo-area">
                    <div className="souris-logo-placeholder">
                        LOGO
                    </div>

                    <h2> Souris Management</h2>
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

                <div className="souris-left-footer">
                    Administration du matériel informatique
                </div>
                <div className="admin-footer">
                    Administration Panel © 2026
                </div>

            </aside>

            {/* MAIN */}
            <main className="souris-right">

                <div className="souris-form-container">

                    {/* HEADER */}
                    <div className="souris-form-header">

                        <div className="souris-form-icon">
                            🖱️
                        </div>

                        <div>
                            <h2>Ajouter une souris</h2>
                            <p>
                                Remplissez les informations de la souris
                            </p>
                        </div>


                    </div>

                    {/* FORM */}
                    <form onSubmit={Ajousouris}>

                        <div className="souris-form-grid">

                            <div className="souris-input-group">
                                <label>Nom de la souris</label>

                                <input
                                    type="text"
                                    placeholder="Ex : Logitech G502"
                                    value={nom}
                                    onChange={(e) => setnom(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="souris-input-group">
                                <label>Prix (DH)</label>

                                <input
                                    type="number"
                                    placeholder="Ex : 350"
                                    value={price}
                                    onChange={(e) => setprice(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="souris-input-group souris-full">
                                <label>Description</label>

                                <input
                                    type="text"
                                    placeholder="Description de la souris"
                                    value={description}
                                    onChange={(e) => setdescription(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="souris-input-group souris-full">
                                <label>Type</label>

                                <input
                                    type="text"
                                    placeholder="type de souris"
                                    value={type}
                                    onChange={(e) => settype(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="souris-input-group souris-full">
                                <label>Status</label>

                                <input
                                    type="text"
                                    placeholder="quantite de souris"
                                    value={status}
                                    onChange={(e) => setstatus(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="souris-input-group souris-full">
                                <label>Photo</label>

                                <input
                                    type="file"
                                    placeholder="ajouter de photo de souris"
                                    onChange={(e) => setphoto(e.target.files[0])}
                                    required
                                />
                            </div>


                        </div>
                        

                        

                        <button type="submit" className="souris-submit-btn">
                            Ajouter la souris →
                        </button>
                        <button type="button"
                                className="portable-back"
                                onClick={() => navigate("/AjouterArticle")}>
                                ← Retour
                        </button>

                    </form>

                </div>

            </main>

        </div>
    );
}
