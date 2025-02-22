import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import one from "../../Assets/Projects/1.jpeg";
import two from "../../Assets/Projects/2.jpg";
import three from "../../Assets/Projects/3.jpg";
import four from "../../Assets/Projects/4.jpg";
import five from "../../Assets/Projects/5.jpg";
import six from "../../Assets/Projects/6.jpg";
import bitsOfCode from "../../Assets/Projects/blog.png";

import { useSelector } from 'react-redux';


function Projects() {
  const globalState = useSelector(state => state);
  const imgObj = {
    1: one,
    2: two,
    3: three,
    4: four,
    5: five,
    6: six,
    7: chatify,
    8: editor,
    9: bitsOfCode,
  }
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        {
          globalState?.data?.projectRouter?.length ?
            <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
              {globalState?.data?.projectRouter?.map((val, index) => {
                return <Col md={4} className="project-card">
                  <ProjectCard
                    imgPath={globalState?.data?.['projectRouterImagesLink']?.[`project${index+1}`] || imgObj[index+1]}
                    title={val?.title}
                    description={val?.description}
                    ghLink={val?.githubLink}
                    demoLink={val?.demoLink}
                  />
                </Col>
              })}
            </Row>
            :
            <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
              <Col md={4} className="project-card">
                <ProjectCard
                  imgPath={imgObj[1]}
                  title="My portfolio"
                  description=""
                  ghLink=""
                  demoLink="https://play.google.com/store/apps/details?id=com.reliancenippon.salesassist&pcampaignid=web_share"
                />
              </Col>
            </Row>
        }
      </Container>
    </Container>
  );
}

export default Projects;
