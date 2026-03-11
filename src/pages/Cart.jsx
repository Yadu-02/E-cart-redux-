import React from 'react'
import Header from '../components/Header'
import { useDispatch, useSelector } from 'react-redux';


function Cart() {

  const dispatch=useDispatch()
  const cart=useSelector(state=>state.cartReducer||[]);
  const total=cart.reduce((acc,item)=>acc+item.totalPrice,0)
  return (
    <>
    <Header />
      <div style={{marginTop:'100px',color:'#B4BFFF'}}>
        <div className='container-fluid row w-100' >
          <div className='col-lg-1'></div>
          <div className='col-lg-7'>
            <div className='card rounded mt-3 p-3'>
              <table className='mt-2' >
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Image</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody style={{height:'200px'}}>
                  {cart.map((product,index)=>
                  (<tr>
                    <td>{index+1}</td>
                    <td>{product.title}</td>
                    <td><div style={{width:'300px',height:'100px'}}><img style={{}} className='w-100 h-100' src={product.thumbnail} alt="" /></div></td>
                    <td><button className='btn text-danger fw-bolder'>-</button><input type="text" className='text-center' readOnly style={{width:'25%'}} />
                      <button className='btn text-success fw-bolder'>+</button>
                    </td>
                    <td></td>
                    <td></td>
                  </tr>)
                  )
                  }
                </tbody>
              </table>
            </div>
          </div>
          <div className='col-lg-3'>
            <div className='text-dark'>
              <p>Cart Summary</p>
              <p>Total Products: <span>.lenght</span></p>
              <p>Total Products: <span className='text-danger'>total</span></p>
  
            </div>
            <div className='"d-grid m-2'>
              <button className='btn btn-success rounded'>Checkout</button>
              
            </div>
          </div>
          <div className='col-lg-1'></div>
        </div>
  
      </div>
    </>
  )
}

export default Cart