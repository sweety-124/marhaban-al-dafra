import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import 'leaflet/dist/leaflet.css'
import Layout from './components/Layout'
import { useSavedBusinesses } from './hooks/useSavedBusinesses'
import AdminPage from './pages/AdminPage'
import CurrencyPage from './pages/CurrencyPage'
import ExplorePage from './pages/ExplorePage'
import HomePage from './pages/HomePage'
import MapPage from './pages/MapPage'
import ProfileLogin from './pages/ProfileLogin'
import ProfilePage from './pages/ProfilePage'
import RegistrationPage from './pages/RegistrationPage'
import SavedPage from './pages/SavedPage'
import TranslationPage from './pages/TranslationPage'
import WelcomePage from './pages/WelcomePage'
import './App.css'

const queryClient = new QueryClient()

export default function App() {
  const listingActions = useSavedBusinesses()

  return <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage {...listingActions} />} />
          <Route path="/explore" element={<ExplorePage {...listingActions} />} />
          <Route path="/business/:slug" element={<ProfilePage {...listingActions} />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/translate" element={<TranslationPage />} />
          <Route path="/currency" element={<CurrencyPage />} />
          <Route path="/saved" element={<SavedPage {...listingActions} />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/profile" element={<ProfileLogin />} />
          <Route path="/welcome" element={<WelcomePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  </QueryClientProvider>
}
