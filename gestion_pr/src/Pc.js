
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
// import "./Pcs.css";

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

    const ajou = (e) => {
        e.preventDefault();
        

        fetch('http://127.0.0.1:8000/api/ajouter', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                NOM, CPU, GPU, RAM,
                Stockage, Carte_mere, PSU, Price
            })
        })
        .then(res => res.json())
        .then(data => {
            alert(data.message);
        })
        .catch(error => alert(error));
    };

    return (
        <div className="ajouter-page">

            <div className="ajouter-left">
                <div className="logo-area">
                    <div className="logo-placeholder">
                        YOUR LOGO
                    </div>
                </div>

                <div className="left-content">
                    <h1>PC Management</h1>
                    <p>
                        Manage your computer products
                        easily and efficiently.
                    </p>
                </div>

                <div className="left-footer">
                    Administration Panel
                </div>
            </div>

            <div className="ajouter-right">
                <div className="form-container">

                    <div className="form-header">
                        <span className="form-icon">+</span>
                        <div>
                            <h2>Ajouter un PC</h2>
                            <p>Remplissez les informations du PC</p>
                        </div>
                    </div>

                    <form onSubmit={ajou}>

                        <div className="form-grid">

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

                        </div>

                        <button type="submit" className="submit-btn">
                            Ajouter le PC
                            <span>→</span>
                        </button>

                        <button className="submit-bt" onClick={() => navigate("/EspaceAdmin")}>
                        <span> → </span> Reteur
                    </button>

                    </form>
                </div>
            </div>

        </div>
    );
}
