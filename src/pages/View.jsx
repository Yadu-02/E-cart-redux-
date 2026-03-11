import React from 'react'
import { Button } from 'react-bootstrap'
import Header from '../components/Header'




function View() {
  return (
    <>
    <Header />
      <div style={{marginTop:'100px',color:'#B4BFFF', alignContent:'center',marginLeft:'auto' ,marginRight:'auto'}} className='container'>
        <div className='row w-75 container '>
          <div className='col-lg-4 mt-5 overflow-hidden object-fit-contain'>
            <img className='w-100' src="https://rukminim2.flixcart.com/image/1396/1396/xif0q/headphone/l/a/a/-original-imahg837nzauzw5f.jpeg?q=90" alt="" />
          </div>
          <div className='col-lg-2'></div>
          <div className='col-lg-6 mt-5'>
            <p>pid:1</p>
            <h3>title</h3>
            <p>description</p>
            <h5>Price: <span className='text-danger'>525</span></h5>
            <div className='d-flex justify-content-between'>
              <Button className='bg-warning'> <i className='fa-solid fa-heart text-black'></i></Button>
              <Button className='bg-warning'> <i class="fa-solid fa-cart-shopping text-black"></i></Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default View