import React from 'react'
import { Link } from 'react-router'

export default function ErrorPage() {
  return (
    <div className='flex items-center text-center space-x-4 flex-col gap-4'>
      <h1>Oops...</h1>
      <p>Something went wrong...</p>
       <Link to="/">
          <button className="btn btn-primary mt-4">
            Go Back Home
          </button>
        </Link>
    </div>
  )
}
