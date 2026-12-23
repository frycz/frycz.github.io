import React from "react";
import { Link } from "gatsby";
import Layout from "../components/Layout";
import Seo from "../components/Seo";

const AboutMePage = () => {
  return (
    <Layout
      title="About me"
      headerNav={
        <p className="header-nav">
          <Link to="/">← Back to main page</Link>
        </p>
      }
    >
      <section>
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

      <section aria-labelledby="principles-heading">
        <h2 id="principles-heading">My principles</h2>
        <ul>
          <li>
            <strong>
              <Link to="/blog/does-a-semantic-layer-help-ai-agents/">
                Measure, don't guess.
              </Link>
            </strong>{" "}
            Run an eval before trusting a change.
          </li>
          <li>
            <strong>Write down the problem.</strong> Nothing gets built until
            the problem is defined.
          </li>
          <li>
            <strong>Long-term value first.</strong> Technology is a means, not
            the goal.
          </li>
          <li>
            <strong>
              <Link to="/blog/composition-is-the-key/">
                Composition is the key.
              </Link>
            </strong>{" "}
            Build from small, focused parts with clear boundaries.
          </li>
          <li>
            <strong>Start simple, then evolve.</strong> A complex system that
            works always grows out of a simple one that worked.
          </li>
          <li>
            <strong>Go deep.</strong> Hide massive complexity behind a simple
            interface.
          </li>
          <li>
            <strong>Text is the universal interface.</strong> Anything that
            speaks text can be automated, by humans and AI alike.
          </li>
          <li>
            <strong>Keep it lean.</strong> Smaller scope and fewer dependencies
            usually means fewer failures.
          </li>
          <li>
            <strong>Keep it robust.</strong> Efficiency without resilience is
            fragile.
          </li>
        </ul>
      </section>
    </Layout>
  );
};

export default AboutMePage;

export const Head = ({ location }) => (
  <Seo
    title="About me"
    description="Staff software engineer with 13+ years of experience, currently focused on AI engineering: building and evaluating AI agents."
    pathname={location.pathname}
  />
);
