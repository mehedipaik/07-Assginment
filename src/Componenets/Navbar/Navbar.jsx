import React from 'react';
import { FaBell } from "react-icons/fa";
const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm ">
                <div className="navbar-start">
                    <a className="btn btn-ghost text-xl" >Action<span className='text-yellow-300 font-bold'>Gallery</span></a>
                </div>
                <div className='navbar-center'>
                    <ul className="menu menu-vertical lg:menu-horizontal bg-base-200 rounded-box justify-center ">
                        <li><a>Home</a></li>
                        <li><a>Auctions</a></li>
                        <li><a>Categories</a></li>
                        <li><a>How to works</a></li>
                    </ul>

                </div>
                <div className="navbar-end flex gap-2">
                    <div className='flex items-center'>
                        <FaBell />
                    </div>

                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img
                                alt="Tailwind CSS Navbar component"
                                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                        </div>
                    </div>

                </div>
            </div>
        </div>

    );
};

export default Navbar;