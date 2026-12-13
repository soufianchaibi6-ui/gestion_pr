
import { useNavigate } from "react-router-dom";
import "./EspaceAdmin.css";

export default function Ajouter_article() {

    const navigate = useNavigate();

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

                    <button className="active">
                        <span>＋</span> Ajouter article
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
                        <h1>Ajouter un article</h1>
                        <p>Choisissez le type de matériel à ajouter.</p>
                    </div>

                    <div className="admin-status">
                        <span></span> Admin connecté
                    </div>
                </div>

                <div className="admin-welcome">
                    <h2>Gestion des articles</h2>
                    <p>
                        Sélectionnez une catégorie pour ajouter
                        un nouvel équipement informatique.
                    </p>
                </div>

                <div className="admin-cards">

                    <div className="admin-card">
                        <div className="card-icon green">💻</div>
                        <h3>PC Bureau</h3>
                        <p>Ajouter un nouvel ordinateur de bureau.</p>
                        <button onClick={() => navigate("/pcs")}>
                            Ajouter PC →
                        </button>
                    </div>

                    <div className="admin-card">
                        <div className="card-icon blue">🖥️</div>
                        <h3>PC Portable</h3>
                        <p>Ajouter un nouvel ordinateur portable.</p>
                        <button onClick={() => navigate("/PcPortable")}>
                            Ajouter PC Portable →
                        </button>
                    </div>

                    <div className="admin-card">
                        <div className="card-icon red">🖱️</div>
                        <h3>Souris</h3>
                        <p>Ajouter une nouvelle souris.</p>
                        <button onClick={()=>navigate("/Ajoutersouris")}>
                            Ajouter Souris →
                        </button>
                    </div>

                    <div className="admin-card">
                        <div className="card-icon green">⌨️</div>
                        <h3>Clavier</h3>
                        <p>Ajouter un nouveau clavier.</p>
                        <button onClick={()=>navigate("/AjouterClavier")}>
                            Ajouter Clavier →
                        </button>
                    </div>

                    <div className="admin-card">
                        <div className="card-icon blue">🖥️</div>
                        <h3>Écran</h3>
                        <p>Ajouter un nouvel écran.</p>
                        <button onClick={()=>navigate('/AjouterEcran')}>
                            Ajouter Écran →
                        </button>
                    </div>

                </div>

                <div className="dashboard-footer">
                    PC Management - Administration
                </div>

            </main>

        </div>
    );
}
