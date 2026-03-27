import React from 'react'
import logo from "../../assets/logo.png"
import { NavLink } from 'react-router'

export default function Navbar() {
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">

                <NavLink
                    to="/"
                    className="btn btn-ghost text-xl flex items-center gap-4 justify-center"
                >
                    <img src={logo} alt="" className="w-10 h-10 rounded-b-lg" />
                    <p>HERO.IO</p>
                </NavLink>
            </div>

            <div className="navbar-center flex flex-col lg:flex">
                <ul className="menu menu-horizontal px-1 flex justify-center text-center items-center gap-4">

                    <li>
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                isActive ? "text-purple-600 font-semibold" : "text-gray-700"
                            }
                        >
                            Home
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/apps"
                            className={({ isActive }) =>
                                isActive ? "text-purple-600 font-semibold" : "text-gray-700"
                            }
                        >
                            Apps
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/installation"
                            className={({ isActive }) =>
                                isActive ? "text-purple-600 font-semibold" : "text-gray-700"
                            }
                        >
                            Installation
                        </NavLink>
                    </li>

                </ul>
            </div>
            <div className="navbar-end">
                <button className="btn btn-primary">Contribute</button>
            </div>
        </div>
    )
}
