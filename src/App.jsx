import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import SeasonMessageSection from './components/SeasonMessageSection.jsx'
import CollectionIntroSection from './components/CollectionIntroSection.jsx'
import NewArrivalsOneSection from './components/NewArrivalsOneSection.jsx'
import NewArrivalsTwoSection from './components/NewArrivalsTwoSection.jsx'
import CollectionEditSection from './components/CollectionEditSection.jsx'
import CosStoriesSection from './components/CosStoriesSection.jsx'
import CosStoriesExpanded from './components/CosStoriesExpanded.jsx'
import DesignPhilosophySection from './components/DesignPhilosophySection.jsx'
import MaterialCraftSection from './components/MaterialCraftSection.jsx'
import FooterSection from './components/FooterSection.jsx'
import './App.css'

function App() {
  const isExpandedStoriesPreview =
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get('preview') === 'cos-stories-expanded'

  if (isExpandedStoriesPreview) {
    return <CosStoriesExpanded />
  }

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
      <CosStoriesSection />
      <DesignPhilosophySection />
      <MaterialCraftSection />
      <FooterSection />
    </>
  )
}

export default App
