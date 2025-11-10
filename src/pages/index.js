import * as React from "react"
import Layout from "../componentes/layout"

const IndexPage = () => {
  return (
    <Layout>
      <h1>Site de Análise de Filmes</h1>
      <p>Bem-vindo ao meu site de análise de filmes, onde pode encontrar tudo sobre os 
        últimos filmes que assisti e sugerir quais próximos filmes devo analisar.</p>
    </Layout>
  )
}

export default IndexPage

export const Head = () => <title>Home Page</title>
