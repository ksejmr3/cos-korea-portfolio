import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import SeasonMessageSection from './components/SeasonMessageSection.jsx'
import CollectionIntroSection from './components/CollectionIntroSection.jsx'
import NewArrivalsOneSection from './components/NewArrivalsOneSection.jsx'
import NewArrivalsTwoSection from './components/NewArrivalsTwoSection.jsx'
import CollectionEditSection from './components/CollectionEditSection.jsx'
import './App.css'

function App() {
  return (
    <>
      <HeroSection>
        <Header />
      </HeroSection>
      <SeasonMessageSection />
      <CollectionIntroSection />
      <NewArrivalsOneSection />
      <NewArrivalsTwoSection />
      <CollectionEditSection />
    </>
  )
}

export default App
