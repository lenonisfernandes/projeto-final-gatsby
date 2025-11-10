import React from "react";
import Layout from "../componentes/layout";

export default function SugestoesPage() {
    return(
        <Layout>
            <h3>Sugira um filme para que eu assista e analise:</h3>
            <div className="container">
                <form name="form_sugestoes" method="post" data-netlify="true" data-netlify-honeypot="bot-field">
                    <input type="hidden" name="form-name" value="form_sugestoes" />
                    <label>Nome:
                        <input type="text" name="nome" required />
                    </label>
                    <label>Email:
                        <input type="email" name="email" required />
                    </label>
                    <label>Filme sugerido:
                        <input type="text" name="filme" required />
                    </label>
                    <label>Motivo da sugestão:
                        <textarea name="motivo" rows="4" required></textarea>
                    </label>
                    <br />
                    <input type="submit" value="Enviar Sugestão" />
                    <br />
                    <input type="reset" value="Limpar" />
                </form>
            </div>
        </Layout>
    )
}