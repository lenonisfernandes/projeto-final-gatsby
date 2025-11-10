import React from "react";
import { Link } from "gatsby";
import "./layout.css";

export default function Layout({ children }) {
    return (
        <main className="layout">
            <div className="header">
                <nav className="topnav">
                    <Link to="/">Início</Link>
                    <Link to="/filmes">Filmes</Link>
                    <Link to="/sugestoes">Sugestões</Link>
                </nav>
            </div>
            <div className="main">{children}</div>
            <div className="footer">INFNET - 2025</div>
        </main>
    )
}