/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: 'Projeto Final Gatsby',
    description: "Catálogo de filmes com críticas, análises e informações detalhadas.",
    siteUrl: `https://www.infnet.edu.br`,
  },
  plugins: [
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'filmes',
        path: `${__dirname}/filmes`,
      },
    },
    "gatsby-plugin-mdx",
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
  ],
}
