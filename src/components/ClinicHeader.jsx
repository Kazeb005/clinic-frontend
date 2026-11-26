import React from 'react'
import { Link } from 'react-router'

function ClinicHeader() {


  return (

        <nav>
            
            <Link to="/offices" style={{paddingRight:"10px"}} >Office</Link>
            <Link to="/offices/new" style={{paddingRight:"10px"}} >Add Office</Link>

        </nav>
            
        
        
  )
}

export default ClinicHeader