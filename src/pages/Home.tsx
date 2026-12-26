import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { HOME_META } from '../data/pageMeta'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import Hero from '../sections/Hero'
import ServicesGrid from '../sections/ServicesGrid'
import AboutUs from '../sections/AboutUs'
import Gallery from '../sections/Gallery'

function Home() {
  const location = useLocation()

  // Rovnaké texty ako v index.html — pri návrate z podstránky sa titulok
  // a popis vrátia na hodnoty úvodnej stránky.
  useDocumentMeta(HOME_META)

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
