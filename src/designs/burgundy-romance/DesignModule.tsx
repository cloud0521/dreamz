import App from './src/App.jsx'
import { AppShell } from './src/app/AppShell'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import './src/timeless.css'

export default function BurgundyRomanceModule() {
  return (
    <AppShell>
      <DesignFontStylesheet
        design="burgundy-romance"
        href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Manrope:wght@300;400;500&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300&display=swap"
      />
      <App />
    </AppShell>
  )
}
