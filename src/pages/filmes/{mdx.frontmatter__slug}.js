import React from "react";
import Layout from "../../componentes/layout";
import { graphql } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

export default function FilmePost({data, children}) {
    
    const image  = getImage(data.mdx.frontmatter.hero_image);

    return(
        <Layout>
            <div style={{
                display: "flex",
                gap: "2rem",
                alignItems: "flex-start"
            }}>
                <GatsbyImage 
                image={image} 
                alt={data.mdx.frontmatter.hero_image_alt} 
                />
                <div style={{ width: "50%" }}>
                <h2>{data.mdx.frontmatter.title}</h2>
                <p>Data: {data.mdx.frontmatter.date}</p>
                {children}
                </div>
            </div>
        </Layout>    
    )
}   

export const query = graphql`
    query ($id: String!) {
        mdx(id: { eq: $id}) {
            frontmatter {
                title
                date(formatString: "MMMM D, YYYY")
                year
                release(formatString: "MMMM D, YYYY")
                director
                rating
                hero_image {
                    childImageSharp {
                        gatsbyImageData(
                            width: 300
                            placeholder: BLURRED
                            formats: [AUTO, WEBP, AVIF]
                        )
                    }
                }
                hero_image_alt
                hero_image_credit_link
                hero_image_credit_text
            }
        }
    }
`

export const Head = ({ data }) => <title>{data.mdx.frontmatter.title}</title>;