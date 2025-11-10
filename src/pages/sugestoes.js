import React from "react";
import Layout from "../componentes/layout";

export default function SugestoesPage() {

      function validarFormulario(event) {
        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const filme = document.getElementById('filme');
        const motivo = document.getElementById('motivo');

        // regex simples para email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (nome.value.trim().length < 2) {
          alert('Por favor, insira seu nome completo.');
          nome.focus();
          event.preventDefault();
          return false;
        }

        if (!emailRegex.test(email.value.trim())) {
          alert('Por favor, insira um e-mail válido.');
          email.focus();
          event.preventDefault();
          return false;
        }

        if (filme.value.trim().length < 2) {
          alert('Por favor, insira o nome do filme.');
          filme.focus();
          event.preventDefault();
          return false;
        }

        if (motivo.value.trim().length < 10) {
          alert('Explique melhor o motivo da sua sugestão (mínimo 10 caracteres).');
          motivo.focus();
          event.preventDefault();
          return false;
        }

        return true; // formulário válido
      }

    return(
        <Layout>
            <h3>Sugira um filme para que eu assista e analise:</h3>
            <div className="container">
                <form name="form_sugestoes" method="POST" data-netlify="true" onSubmit={(e) => validarFormulario(e)}>
                    <input type="hidden" name="form-name" value="form_sugestoes" />
                    <label>Nome:
                        <input type="text" name="nome" id="nome" />
                    </label>
                    <label>Email:
                        <input type="email" name="email" id="email" />
                    </label>
                    <label>Filme sugerido:
                        <input type="text" name="filme" id="filme" />
                    </label>
                    <label>Motivo da sugestão:
                        <textarea name="motivo" rows="4" id="motivo"></textarea>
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