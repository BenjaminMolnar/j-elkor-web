import { useParams } from "react-router-dom"
import { services } from "../data/services"

function ServicePage(){
    const { slug } = useParams()
    const service = services.find((s) => s.slug === slug)

    return <div> Service Page: {service?.name ?? 'neznáma služba'} </div>
}

export default ServicePage

