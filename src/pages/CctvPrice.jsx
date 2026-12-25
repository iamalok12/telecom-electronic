import ServiceGuide from '../components/ServiceGuide'
import guides from '../data/guides.json'

export default function CctvPrice() {
  return <ServiceGuide guide={guides.price} />
}
