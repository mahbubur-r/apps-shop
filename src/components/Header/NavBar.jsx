import React from 'react';
import { Link, Links } from 'react-router';

const NavBar = () => {
    const links = <>
        <Link to='/'><li className='ml-4 text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>Home</li></Link>
        <Link to='/apps'><li className='ml-4 text-xl font-semibold'>Apps</li></Link>
        <Link to='installed'><li className='ml-4 text-xl font-semibold'>Installed</li> </Link>  
    </>
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <div className='flex justify-between items-center md:ml-10'>
                    <img className='h-[40px] w-[40px]' src="/logo.png" alt="" />
                    <p className="font-bold md:ml-2 text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">Apps Shop</p>
                </div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                <a className="btn text-white [background:linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)]" href="https://github.com/t-nijum?tab=repositories"><i class="fa-brands fa-github"></i> Contribute</a>
            </div>
        </div>
    );
};

export default NavBar;