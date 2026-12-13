
import React from "react";
import { useNavigate } from "react-router-dom";
import "./EspaceAdmin.css";

export default function EspaceAdmin() {

    const navigate = useNavigate();

    return (
        <div className="admin-dashboard">

            {/* Sidebar */}
            <aside className="admin-sidebar">

                <div className="admin-logo">
                    <div className="admin-logo-box">LOGO</div>
                    <h2>Admin Space</h2>
                </div>

                <div className="admin-profile">
                    <div className="admin-avatar">A</div>
                    <div>
                        <h4>Administrator</h4>
                        <p>Admin Account</p>
                    </div>
                </div>

                <nav className="admin-menu">

                    <button className="active">
                        <span>▦</span> Dashboard
                    </button>

                    <button onClick={() => navigate("/AjouterArticle")}>
                        <span>＋</span> Ajouter Articles
                    </button>

                    <button onClick={() => navigate("/modifier")}>
                        <span>✎</span> Modifier PC
                    </button>

                    <button onClick={() => navigate("/supprimer")}>
                        <span>⌫</span> Supprimer PC
                    </button>
                        <button onClick={() => navigate("/Login")}>
                        <span>↪</span> Déconnexion
                    </button>
                                        


                </nav>

                <div className="admin-footer">
                    PC Management System
                </div>

            </aside>

            {/* Main Content */}
            <main className="admin-main">

                <header className="admin-header">
                    <div>
                        <h1>Espace Admin</h1>
                        <p>Bienvenue dans votre espace de gestion.</p>
                    </div>

                    <div className="admin-status">
                        <span></span> Admin connecté
                    </div>
                </header>

                <section className="admin-welcome">
                    <h2>Gestion des ordinateurs</h2>
                    <p>
                        Gérez facilement votre stock de PC
                        depuis votre espace administrateur.
                    </p>
                </section>

                <section className="admin-cards">

                    <div className="admin-card">
                        <div className="card-icon green">＋</div>
                        <h3>Ajouter Articles</h3>
                        <p>Ajouter un nouvel article au stock.</p>
                        <button onClick={() => navigate("/AjouterArticle")}>
                            Ajouter maintenant →
                        </button>
                    </div>

                    <div className="admin-card">
                        <div className="card-icon blue">✎</div>
                        <h3>Modifier PC</h3>
                        <p>Modifier les informations d'un ordinateur.</p>
                        <button onClick={() => navigate("/modifier")}>
                            Modifier maintenant →
                        </button>
                    </div>

                    <div className="admin-card">
                        <div className="card-icon red">⌫</div>
                        <h3>Supprimer PC</h3>
                        <p>Supprimer un ordinateur du stock.</p>
                        <button onClick={() => navigate("/supprimer")}>
                            Supprimer maintenant →
                        </button>
                    </div>

                </section>

                <footer className="dashboard-footer">
                    © 2026 PC Management - Admin Dashboard
                </footer>

            </main>

        </div>
    );
}
