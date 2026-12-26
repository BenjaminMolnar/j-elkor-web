import { useParams } from 'react-router-dom'
import NnConnectionAnimation from '../components/NnConnectionAnimation'
import PhotoGallery from '../components/PhotoGallery'
import SectionBadge from '../components/SectionBadge'
import ServiceBenefits from '../components/ServiceBenefits'
import ServiceFeatures from '../components/ServiceFeatures'
import ServiceHero from '../components/ServiceHero'
import ServiceSteps from '../components/ServiceSteps'
import { services } from '../data/services'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

function ServicePage() {
  const { slug } = useParams()
  const service = services.find((s) => s.slug === slug)

  // Hook musí byť zavolaný vždy (pred early returnmi nižšie), preto sa
  // titulok pre neexistujúcu službu rieši tu, nie vo vetve "nenašla sa".
  useDocumentMeta(
    service
      ? {
          title: `${service.name} Rožňava | J-ELKOR s.r.o.`,
          description: service.detail?.seoDescription,
          path: `/sluzby/${service.slug}`,
        }
      : { title: 'Stránka sa nenašla | J-ELKOR s.r.o.' },
  )

  if (!service) {
    return (
      <div className="px-8 py-24 text-center text-gray-600">
        Služba sa nenašla.
      </div>
    )
  }

  if (!service.detail) {
    return (
      <div className="px-8 py-24 text-center">
        <h1 className="font-sans text-3xl font-bold text-gray-900">
          {service.name}
        </h1>
        <p className="mt-4 text-gray-600">Obsah tejto stránky pripravujeme.</p>
      </div>
    )
  }

  const { detail } = service
  const hasBody = detail.benefits ?? detail.steps ?? detail.featureCards

  return (
    <>
      <ServiceHero
        title={detail.heroTitle}
        subtitle={detail.heroSubtitle}
        coverImage={detail.coverImage}
        coverPosition={detail.coverPosition}
      />

      {detail.benefits && (
        <section className="bg-section-alt pb-16">
          <SectionBadge>Naše služby</SectionBadge>
          <div className="mt-16">
            <ServiceBenefits benefits={detail.benefits} />
          </div>
        </section>
      )}

      {detail.steps && (
        <section className="bg-section-alt py-16">
          {service.slug === 'nn-pripojky' && <NnConnectionAnimation />}
          <ServiceSteps steps={detail.steps} />
        </section>
      )}

      {detail.featureCards && (
        <section className="bg-section-alt py-16">
          <ServiceFeatures
            intro={detail.featureIntro ?? []}
            cards={detail.featureCards}
          />
        </section>
      )}

      {!hasBody && (
        <section className="bg-section-alt py-16 text-center text-gray-700">
          Obsah tejto sekcie pripravujeme.
        </section>
      )}

      {detail.galleryImages && (
        <section className="bg-white pb-16">
          <PhotoGallery
            title={detail.galleryTitle}
            images={detail.galleryImages}
          />
        </section>
      )}
    </>
  )
}

export default ServicePage
