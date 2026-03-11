import React from 'react'
import { Col, Row } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
Header

function Wishlist() {
  return (
    <div>
      <Header />
      <Row>
          <Col className='m-3'>
            <Card style={{ width: '18rem' }}>
              <Link to={`/view/:id`}><Card.Img variant="top" src="holder.js/100px180" /></Link>
              <Card.Body>
                <Card.Title>Card Title</Card.Title>
                <Card.Text>
                  Some quick example text to build on the card title and make up the
                  bulk of the card's content.
                </Card.Text>
                <Button variant="primary"> <i className='fa-solid fa-heart text-danger'></i>Go somewhere</Button>
                <Button variant="primary"> <i className="fa-solid fa-cart-shopping"></i>Go somewhere</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row></div>
  )
}

export default Wishlist