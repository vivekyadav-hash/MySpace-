import React from "react";
import './Navbar.css';

function Navbar(){
    return(
       <div className="w-full h-24 fixed top-0 bottom-0 right-0 left-0">
        <div className="katibeh-regular absolute top-5 left-4 bg-gradient-to-b from-[#383636] to-[#14131D]">
            <h4 className="center">MySpace</h4>
        </div>
        <div className="nav-options">
         <links className="options">Home</links>
         <links className="options" >About</links>
         <links className="options" >Experience & Achievement</links>
         <links className="options" >Projects</links>
         <links className="options" >Certificates</links>
         <links className="options" >Contact</links>
        </div>
       </div>
    )
}

export default Navbar;