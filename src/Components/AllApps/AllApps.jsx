import React from 'react'
import { useLoaderData } from 'react-router'
import AppsCard from '../Home/AppsCard'

export default function AllApps() {
    const apps = useLoaderData()
  return (
    <div className='m-4/5 mx-auto'>
        <div>
            <h1 className='text-4xl text-violet-950 text-center items-center m-2 font-extrabold'>Our all Applications!!</h1>
            <p className='text-xl text-violet-950 items-center m-2 font-extrabold'>Apps Count: {apps.length}</p>
        </div>

        <div className="grid grid-cols-4 gap-4">
                {
                    apps.map(app=><AppsCard app={app}></AppsCard>)
                }
            </div>
    </div>
  )
}
