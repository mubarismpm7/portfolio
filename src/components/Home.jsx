import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import profile from '../assets/profile.jpg'
import About from './About';

function Home() {
  return (
    <>
      <Container className='mt-5'>
        <Row className='mt-5'>
          <Col className='d-flex flex-column justify-content-center align-items-center'>
            <h6>Hello, I'm</h6>
            <h1 className='text-primary-emphasis'>MUBARIS HAREEF M P</h1>
            <h3 className='text-success'>Python Fullstack Developer</h3>
            <About/>
            <button className='btn btn-primary px-5'>Contact me</button>
          </Col>
          <Col className='d-flex flex-column justify-content-center align-items-center'>
            <img id="profile" src={profile} alt="" className='border rounded-circle' width={"300px"} height={'300px'} />
          </Col>
        </Row>
      </Container>
    </>
  )
}

export default Home
