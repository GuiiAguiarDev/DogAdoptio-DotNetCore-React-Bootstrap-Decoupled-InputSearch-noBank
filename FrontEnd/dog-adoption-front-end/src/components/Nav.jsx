import React from 'react'
import "./Nav.css"
import dogLog from "../assets/logo-dog.png"
const Nav = () => {
  return (
    <div className='col-12 d-flex justify-content-around bg-light '>
    <img src={dogLog} width="64" height="64"/>
     <ul className='d-flex list-unstyled  mt-4'>
           <li><a className='me-5 text-decoration-none text-black'>Home</a></li>
            <li><a className='me-5 text-decoration-none text-black'>Cachorros</a></li>
            <li><a className='me-5 text-decoration-none text-black'>Contato</a></li>
          </ul>

</div>

  )
}

export default Nav