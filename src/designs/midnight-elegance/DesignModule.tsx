import { AppShell } from './src/app/AppShell'
import App from './src/App.jsx'
import Dashboard from './src/Dashboard.jsx'
import './src/midnight.css'

export default function MidnightEleganceModule() {
  const page = window.location.hash === '#dashboard' ? <Dashboard /> : <App />
  return <AppShell>{page}</AppShell>
}
