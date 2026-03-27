import React from 'react'
import AppsCard from './AppsCard'
import { NavLink } from 'react-router'


export default function AppsHome({apps}) {
    
  return (
    <div className='w-4/5 mx-auto'>
        <h1 className='text-center text-2xl font-extrabold'>
            Our Trending Apps....
        </h1>
        <p className='text-center'>
            Explore the apps developed by us
        </p>
        <div className="grid grid-cols-4 gap-4">
            {
                apps.slice(0, 8).map(app=><AppsCard app={app}></AppsCard>)
            }
        </div>
        <div className='items-center text-center'>
            <NavLink
                    to="/apps"
                    className="btn btn-soft btn-secondary text-xl flex items-center gap-4 justify-center m-6">
                       Show All Apps
                </NavLink>
        </div>
    </div>
  )
}
