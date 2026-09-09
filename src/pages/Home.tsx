import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../sections/Hero'
import ServicesGrid from '../sections/ServicesGrid'
import AboutUs from '../sections/AboutUs'
import Gallery from '../sections/Gallery'

function Home() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    document.getElementById(location.hash.slice(1))?.scrollIntoView({
      behavior: 'smooth',
    })
  }, [location.hash])

  return (
    <>
      <Hero />
      <ServicesGrid />
      <AboutUs />
      <Gallery />
    </>
  )
}

export default Home
