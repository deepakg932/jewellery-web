import HeroSection from '../components/home/HeroSection'
import CategoryShowcase from '../components/home/CategoryShowcase'
import CuratedPicks from '../components/home/CuratedPicks'
import WeeklyHighlights from '../components/home/WeeklyHighlights'
import ServiceFeatures from '../components/home/ServiceFeatures'
import ClientLove from '../components/home/ClientLove'
import EmailSignup from '../components/home/EmailSignup'
import SocialGallery from '../components/home/SocialGallery'
import OfferSection from '../components/home/OfferSection'
import TrendingProducts from '../components/home/TrendingProducts'
import LatestProducts from '../components/home/LatestProducts'  // Add this

const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <CategoryShowcase />
      <TrendingProducts />
      <LatestProducts />  {/* Add after Trending */}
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