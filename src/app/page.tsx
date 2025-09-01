import Banner from '../components/Banner';
import ServicesPreview from '../components/ServicesPreview';
import PlansSection from '../components/PlansSection';
import Testimonials from '../components/Testimonials';
import NearbySection from '../components/NearbySection';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Banner />
      <ServicesPreview />
      <NearbySection />
      <PlansSection />
      <Testimonials />
 
    </div>
  );
}
