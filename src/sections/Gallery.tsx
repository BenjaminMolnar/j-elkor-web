import PhotoGallery from '../components/PhotoGallery'

// Ručne vybraný výber fotiek naprieč ponukami pre Home galériu.
const images = [
  '/ponuky/elektroinstalacie/1000019677.jpg',
  '/ponuky/bleskozvody/cover.jpg',
  '/ponuky/bleskozvody/1000019678.jpg',
  '/ponuky/vykopove_prace/cover.jpg',
  '/ponuky/vykopove_prace/1000019686.jpg',
  '/ponuky/vykopove_prace/20260701_131014.jpg',
  '/ponuky/nn_pripojky/cover.jpg',
  '/ponuky/vratniky/cover.jpg',
  '/ponuky/elektroinstalacie/1000019672.jpg',
  '/ponuky/elektroinstalacie/1000019682.jpg',
  '/ponuky/elektroinstalacie/1000019684.jpg',
  '/ponuky/elektroinstalacie/elektro.jpg',
  '/ponuky/elektroinstalacie/elektroinsatalacia2_prax.jpg',
  '/ponuky/vykopove_prace/20260703_165138.jpg',
  '/ponuky/vykopove_prace/20260711_121459.jpg',
  '/ponuky/vykopove_prace/sluzobne_auto.jpg',
  '/ponuky/nn_pripojky/1000019688.jpg',
  '/ponuky/nn_pripojky/1000019689.jpg',
  '/ponuky/elektroinstalacie/cover.jpg',
]

function Gallery() {
  return (
    <section id="galeria" className="scroll-mt-25 bg-section-alt pb-16">
      <PhotoGallery title="Galéria služieb" images={images} />
    </section>
  )
}

export default Gallery
