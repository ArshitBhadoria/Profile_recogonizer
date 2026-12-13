import React from 'react'
import {Link }from 'react-router-dom'

const nav = () => {
  return (
    <div id="nav">
        <div id="sym">
            <img src="https://i.pinimg.com/736x/64/88/0b/64880b9b0fe5b53bbe3f7280d262b33f.jpg" alt="Logo"/><b>
                <i>Profile recogonizer</i>
            </b>
        </div>
        <nav>
            <Link to="/"><img src = "https://i.pinimg.com/736x/64/88/0b/64880b9b0fe5b53bbe3f7280d262b33f.jpg" alt="LOGO"/>
            </Link>
            
        </nav>
      
    </div>
  )
}

export default nav
