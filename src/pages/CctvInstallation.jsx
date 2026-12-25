import ServiceGuide from '../components/ServiceGuide'
import guides from '../data/guides.json'

export default function CctvInstallation() {
  return <ServiceGuide guide={guides.installation} />
}
