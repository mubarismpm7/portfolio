import React from 'react'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Projects() {

  const myProjects = [
    {
      title: "Student Management",
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore alias quibusdam velit repellendus tenetur ipsum.",
      image: "/projects/project1.jpg"
    },
    {
      title: "Todo App",
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore alias quibusdam velit repellendus tenetur ipsum.",
      image: "/projects/project2.jpg"
    },
    {
      title: "Diet Planner App",
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore alias quibusdam velit repellendus tenetur ipsum.",
      image: "/projects/project3.jpg"
    },
    {
      title: "Online Job portal",
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore alias quibusdam velit repellendus tenetur ipsum.",
      image: "/projects/project4.jpg"
    },
  ]

  return (
    <div>
      <h3 className='text-center text-primary-emphasis mt-5'>My Works</h3>
      <Row className='m-5'>
        {
          myProjects.map((project) => (
            <Col key={project.title}>
              <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={project.image} />
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>
                    {project.description}
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        }
      </Row>
    </div>
  )
}

export default Projects
