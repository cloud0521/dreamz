import App from './src/App.jsx'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import './src/styles.css'
import './src/invitation-motion.css'

export default function SageGardenModule() {
  return (
    <>
      <DesignFontStylesheet
        design="sage-garden"
        href="https://fonts.googleapis.com/css2?family=Allura&family=DM+Sans:wght@400;500;600&family=Italiana&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
      />
      <App />
    </>
  )
}
