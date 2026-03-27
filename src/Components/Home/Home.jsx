import React from 'react'
import Hero from './Hero'
import AppsHome from './AppsHome'
import { useLoaderData } from 'react-router'


export default function Home() {
  const apps = useLoaderData()
  return (
    <div>
      <Hero></Hero>
      <AppsHome apps={apps}></AppsHome>
    </div>
  )
}
