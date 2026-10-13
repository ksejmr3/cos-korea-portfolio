import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import SeasonMessageSection from './components/SeasonMessageSection.jsx'
import CollectionIntroSection from './components/CollectionIntroSection.jsx'
import './App.css'

function App() {
  return (
    <>
      <HeroSection>
        <Header />
      </HeroSection>
      <SeasonMessageSection />
      <CollectionIntroSection />
    </>
  )
}

export default App
