import React from "react";
import { Link, graphql } from "gatsby";
import Layout from "../components/Layout";
import Seo from "../components/Seo";

const IndexPage = ({ data }) => {
  const projects = data.projects.edges;
  const posts = data.posts.edges;

  return (
    <Layout subtitle="Building reliable AI agents.">
      <section aria-labelledby="about-heading">
        <h2 id="about-heading">About me</h2>
        <p>
          I am a staff software engineer with over 13 years of professional
          experience, currently focused on AI engineering.
        </p>
        <p>
          I build AI agents that query data to answer business questions, and I
          measure what makes them reliable. I publish small, reproducible LLM
          evaluations here, for example on{" "}
          <Link to="/blog/does-a-semantic-layer-help-ai-agents/">
            how much a semantic layer helps an agent write SQL
          </Link>
          . AI tools (Claude Code, Cursor, Gemini, and more) are also part of my
          daily workflow.
        </p>
        <p>
          I've worked on a variety of web-oriented projects with different
          architectures, approaches, and technologies. Examples are: medical
          software, e-commerce platforms, ETL pipelines and more. Thanks to
          that, I gained a solid understanding of web development challenges and
          I feel comfortable working across the full application stack - both
          front-end and back-end.
        </p>
        <p>
          I have strong commercial back-end experience, primarily with Python
          and Node.js (Django and Express frameworks), but throughout my career
          I have tried many other technologies like PHP, ASP.NET and C++. I
          design robust data models, implement efficient APIs and optimise
          database queries. It all results in delivering reliable,
          fault-tolerant and scalable services.
        </p>
        <p>
          I also gained extensive expertise in designing and implementing
          single-page applications. I build robust, reusable components (React
          is my UI library of choice) and implement reliable state management
          using modern libraries. I pay close attention to user interface
          performance and accessibility.
        </p>
        <p>
          My role goes beyond writing code. In my current project (ETL and data
          pipelines) I participate in designing and implementing technical
          strategies, I lead engineering teams during feature implementation,
          and I actively mentor other developers, helping them grow and improve
          their technical skills. I lead those teams AI-first — coding agents do
          a large share of the implementation, and my job is knowing where they
          don't hold up. We still own the architecture, data correctness, and
          the review that catches what the model got confidently wrong. Working
          this way buys time back, and we spend it on performance optimization
          and security.
        </p>
        <p>
          Outside work, the pet project I am proudest of is{" "}
          <a href="https://www.geotraders.app">GeoTraders</a> — a GPS-based
          mobile app I built and still maintain, where people send “treasures”
          on tour and follow them as they travel. I also ride a bike, work out
          at the gym, hike, and enjoy drip coffee.
        </p>
      </section>

      <section aria-labelledby="work-heading">
        <h2 id="work-heading">Work experience</h2>
        <ul className="inline">
          <li>Staff AI Engineer @ Adverity, 2026 - present.</li>
          <li>Staff Software Engineer @ Adverity, 2022 - 2026.</li>
          <li>Senior Software Engineer @ Adverity, 2020 - 2022.</li>
          <li>Senior Software Engineer @ Symphony Solutions, 2019 - 2020.</li>
          <li>Software Engineer @ Symphony Solutions, 2017 - 2019.</li>
          <li>Software Engineer @ Cyfrowa Foto, 2015 - 2017.</li>
          <li>Software Engineer @ Soft System, 2013 - 2015.</li>
          <li>Freelance Web Developer @ Self-employed, 2010 - 2013.</li>
        </ul>
      </section>

      <section aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects</h2>
        <p>I like building things. Here is what I decided to publish.</p>
        <ul className="inline">
          {projects.map(({ node }) => (
            <li key={node.frontmatter.slug}>
              <Link to={`/projects/${node.frontmatter.slug}`}>
                {node.frontmatter.title}
              </Link>{" "}
              - {node.frontmatter.description}
            </li>
          ))}
        </ul>
        <p>
          <Link to="/projects">See all projects →</Link>
        </p>
      </section>

      <section aria-labelledby="blog-heading">
        <h2 id="blog-heading">Blog</h2>
        <p>
          I write about software development, mostly about building and
          evaluating AI agents.
        </p>
        <ul className="inline">
          {posts.map(({ node }) => (
            <li key={node.frontmatter.slug}>
              <Link to={`/blog/${node.frontmatter.slug}`}>
                {node.frontmatter.title}
              </Link>
              <span className="muted"> — {node.frontmatter.date}</span>
            </li>
          ))}
        </ul>
        <p>
          <Link to="/blog">Read all posts →</Link>
        </p>
      </section>

      <section aria-labelledby="links-heading">
        <h2 id="links-heading">Links</h2>
        <ul className="inline">
          <li>
            Social: <a href="https://github.com/frycz">GitHub</a> ⋅{" "}
            <a href="https://www.linkedin.com/in/adam-sawicki-a3873788/">
              LinkedIn
            </a>
          </li>
          <li>
            Apps: <a href="https://geotraders.app/">GeoTraders</a> ⋅{" "}
            <a href="https://play.google.com/store/apps/details?id=com.frycz.simplecalories">
              Simple Calories
            </a>
          </li>
          <li>
            Packages:{" "}
            <a href="https://pypi.org/user/frycz/">PyPI packages</a> ⋅{" "}
            <a href="https://crates.io/users/frycz">Cargo packages</a> ⋅{" "}
            <a href="https://www.npmjs.com/~frycz">NPM packages</a>
          </li>
          <li>
            A song:{" "}
            <a href="https://www.youtube.com/watch?v=t6wDXcNWb54">
              End of Summer
            </a>
          </li>
        </ul>
      </section>
    </Layout>
  );
};

export default IndexPage;

export const Head = ({ location }) => (
  <Seo
    description="Software engineer with 13+ years of experience, now focused on AI engineering: building and evaluating AI agents. Writing about software development, LLM evaluations and agent architecture."
    pathname={location.pathname}
  />
);

export const query = graphql`
  query {
    projects: allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/content/projects/" } }
      sort: { fields: [frontmatter___date], order: DESC }
      limit: 5
    ) {
      edges {
        node {
          frontmatter {
            title
            slug
            description
          }
        }
      }
    }
    posts: allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/content/blog/" } }
      sort: { fields: [frontmatter___date], order: DESC }
      limit: 5
    ) {
      edges {
        node {
          frontmatter {
            title
            slug
            date(formatString: "MMMM DD, YYYY")
          }
        }
      }
    }
  }
`;
