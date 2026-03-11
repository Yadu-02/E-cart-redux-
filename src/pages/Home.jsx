import React, { useEffect } from 'react'
import { Col, Row, Spinner } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slice/productSlice';
import '../App.css'
import { addToWishlist } from '../redux/slice/wishListSlice';
import Wishlist from './Wishlist';



function Home() {

  const dispatch = useDispatch()
  const { allProducts, error, loading } = useSelector(state => state.productReducer)

  const handleWishList=(product)=>{
    const existingProduct=Wishlist.find(item=>item.id==product.id)


    if(existingProduct){
      alert("item already exist")
    }
    else
    {
      dispatch(addToWishlist(product))
    }
  }
  useEffect(() => {
    dispatch(fetchProducts())
  },[])

  console.log(allProducts);


  return (

    <>
      <Header insideHome />
      <div data-bs-theme="" className='p-1' style={{ backgroundColor: '#ffffffff', minHeight: '100vh' }}>

        {loading ?
          <div style={{ height: '100vh', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Spinner animation="grow" variant="dark" />
          </div>
          : <Row className=''>
            {
              allProducts.length > 0 ? allProducts.map(product => (
                <Col className='m-1'>
                  <Card className='rounded-3' style={{ borderRadius: '50px', width: '22rem', height: '31rem', color: '#656b8cff', border: 'none'}}>
                    <Link to={`/view/${product.id}`} ><Card.Img style={{ border: 'none', backgroundColor: 'white' }} variant="top" src={`${product.thumbnail}`} /></Link>
                    <Card.Body className='bg-white'>
                      <Card.Title style={{ fontSize: '19px', color: '#656b8cff', fontWeight: 'bolder' }}>{product.title}</Card.Title>
                      <Card.Text className='' style={{ fontSize: '14px', color: '#656b8cff' }}>
                        {product.description.slice(0, 40)}....
                      </Card.Text>
                      <div className='d-flex justify-content-between'>
                        <Button className="bg-dark me-auto rounded-pill" onClick={()=>handleWishList(product)}>
                          <i className="fa-solid fa-heart text-danger"></i>
                        </Button>

                        <Button className="bg-dark ms-auto rounded-pill" o>
                          <i className="fa-solid fa-cart-shopping"></i>
                        </Button>

                      </div></Card.Body>
                  </Card>
                </Col>
              )) : null
            }

          </Row>}
      </div>
    </>

  )
}

export default Home