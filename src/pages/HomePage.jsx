import HeroSection from '../components/home/HeroSection'
import CategoryShowcase from '../components/home/CategoryShowcase'
import CuratedPicks from '../components/home/CuratedPicks'
import WeeklyHighlights from '../components/home/WeeklyHighlights'
import ServiceFeatures from '../components/home/ServiceFeatures'
import ClientLove from '../components/home/ClientLove'
import EmailSignup from '../components/home/EmailSignup'
import SocialGallery from '../components/home/SocialGallery'
import OfferSection from '../components/home/OfferSection'
import TrendingProducts from '../components/home/TrendingProducts'  // Add this import

const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <CategoryShowcase />
      <TrendingProducts />  {/* Add this section - placed after offers for better flow */}
      <CuratedPicks />
      <OfferSection />
      <WeeklyHighlights />
      <ServiceFeatures />
      <ClientLove />
      <EmailSignup />
      <SocialGallery />
    </main>
  )
}

export default HomePage