import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { DesignFontStylesheet } from '../components/DesignFontStylesheet'

function RootLayout() {
  return (
    <div className="min-h-screen bg-dreamz-ivory text-dreamz-charcoal">
      <DesignFontStylesheet
        design="dreamz-site"
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap"
      />
      <Navbar />

      <Outlet />

      <Footer />
    </div>
  )
}

export default RootLayout
