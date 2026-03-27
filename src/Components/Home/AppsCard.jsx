import React from 'react'
import { FaDownload } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

export default function AppsCard({ app }) {
    return (
        <div className='gap-4 m-2'>
            <div className="card bg-base-100 w-96 shadow-sm gap-4 m-2">
                <figure className="px-10 pt-10">
                    <img
                        src={app.image}
                        alt=""
                        className="rounded-xl" />
                </figure>
                <div className="card-body items-center text-center">
                    <h2 className="card-title">{app.title}</h2>
                    
                    <div className="flex justify-around items-stretch  gap-6">
                        <button className="btn btn-primary flex justify-center items-center gap-2 ">
                            <FaDownload className="text-xl" />
                            {app.downloads}</button>
                        <button className="btn btn-primary flex justify-center items-center gap-2 ">
                            <FaStar className="text-yellow-400 text-xl" />
                            {app.ratingAvg}</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
