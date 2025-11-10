import React from "react";
import Layout from "../../componentes/layout";
import { useStaticQuery, graphql, Link } from "gatsby";

export default function FilmesPage() {

    const data = useStaticQuery(graphql`
        query {
            allMdx(limit: 20, sort: {frontmatter: {date: DESC}}) {
                nodes {
                    frontmatter {
                        date(formatString: "DD/MM/YYYY")
                        title
                        rating
                        slug
                    }
                    id
                    excerpt
                }
            }
        }
    `);

    const filmes = data.allMdx.nodes;

    return(
        <Layout>
            <p>Esses são os últimos filmes </p>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "1.5rem",
                }}
                >
                {filmes.map((filme) => (
                    <Link
                    key={filme.id}
                    to={`/filmes/${filme.frontmatter.slug}`}
                    style={{
                        display: "block",
                        textDecoration: "none",
                        borderRadius: "8px",
                        padding: "1rem",
                        backgroundColor: "#1e1e1e",
                        color: "#f0f0f0",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
                        transition: "background 0.2s ease, transform 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#2a2a2a")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#1e1e1e")}
                    >
                    <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                        {filme.frontmatter.title}
                    </h2>
                    <p style={{ fontSize: "0.9rem", color: "#aaa", marginBottom: "0.5rem" }}>
                        Publicado em {filme.frontmatter.date}
                    </p>
                    <p style={{ fontSize: "0.95rem" }}>{filme.excerpt}</p>
                    </Link>
                ))}
            </div>

        </Layout>
    )
}