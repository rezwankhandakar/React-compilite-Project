
import { Menu, X } from 'lucide-react';
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router';



const Navbar = () => {

    const [open,setOpen]= useState(false)
    const menuItems = [
        { id: 1, name: "Home", path: "/" },
        { id: 2, name: "Service", path: "/service" },
        { id: 3, name: "All Products", path: "/products" }

    ];

    const Links = menuItems.map(li => <li key={li.id}><NavLink
      to={li.path}
      className={({ isActive }) =>
        isActive
          ? "bg-amber-500 text-white px-2 rounded-md"
          : "hover:bg-green-500 px-2 rounded-md"
      }
    >
      {li.name}
    </NavLink></li>)

    return (
        <div className='bg-amber-50 text-black'>
            <div className='flex justify-between mx-4'>

                <span className='flex gap-2'>

                    <div className='' onClick={()=> setOpen(!open)}>
                        {open? <X className='md:hidden'></X> : <Menu className='md:hidden'></Menu>}
                    </div>

                    

                    <div>
                         <ul className={`md:hidden absolute duration-500  ${open?'left-0': '-left-40'} bg-amber-300 px-2 rounded-md mt-6`}>
                        {Links}
                    </ul>
                    </div>

                    <h2>My Navbar</h2>
                </span>



                <ul className='md:flex hidden gap-5'>
                    {Links}

                </ul>

                <div><h2>Login</h2></div>
            </div>

        </div>
    );
};

export default Navbar;



