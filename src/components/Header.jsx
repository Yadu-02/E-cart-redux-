import React from 'react'
import { Badge } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchProduct } from '../redux/slice/productSlice';
Badge



function Header({insideHome}) {
  const dispatch=useDispatch()

  return (
    <div>
      <Navbar expand="lg" className="bg-dark" data-bs-theme="dark">
      <Container  className='text-dark' >
        <Navbar.Brand href="#">
          <Link to={'/'} style={{textDecoration:'none',fontSize:'20px',fontWeight:'bolder'}}>
              <i className="fa-brands fa-atlassian fa-rotate-90"></i>E-CART
          </Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        {insideHome&&<Form.Control

             
              type="search"
              placeholder="Search"
              className="ms-5 w-25 bg-dark"
              aria-label="Search"
              onChange={e=>dispatch(searchProduct(e.target.value.toLowerCase()))}
            />}
            
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="ms-auto"
            style={{ maxHeight: '100px' }}
            navbarScroll >
            <Nav.Link className='btn btn-outline-light '>
              <Link to={'/wishlist'} style={{fontSize:'15px',fontWeight:'bolder',textDecoration:'none',border:'none'}}><i className='fa-solid fa-heart text-danger'></i>Wishlist <Badge bg='success rounded ms-2'>0</Badge></Link>
            </Nav.Link>
            <Nav.Link className='btn btn-outline-light'>
              <Link to={'/cart'}className=' ' style={{fontSize:'15px',fontWeight:'bolder',textDecoration:'none' ,border:'none'}}><i class="fa-solid fa-cart-shopping"></i>Cart <Badge bg='dark' className='rounded-5 '>0</Badge></Link>
            </Nav.Link>
            
          </Nav>
          
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header