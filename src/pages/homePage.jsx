import Navbar from '../components/navbar'
import Hero from '../sections/Hero'
import EventInfo from '../sections/EventInfo'
import SDGSection from '../sections/SDGSection'
import Requirements from '../sections/Requirements'
import Gallery from '../sections/Gallery'
import Activities from '../sections/Activities'
import VideoSection from '../sections/VideoSection'
import Schedule from '../sections/Schedule'
import Sponsors from '../sections/Sponsors'
import Footer from '../components/Footer'

const HomePage = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <EventInfo />
      <SDGSection />
      <Requirements />
      <Gallery />
      <Schedule />
      <Activities />
      <VideoSection />
      <Sponsors />
      <Footer />
    </div>
  )
}

export default HomePage