import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { AuthPage } from './pages/AuthPage'
import { JournalPage } from './pages/JournalPage'
import { MapPage } from './pages/MapPage'
import { MePage } from './pages/MePage'
import { PetChatPage } from './pages/PetChatPage'
import { RecordPage } from './pages/RecordPage'
import { TinyClosetPage } from './pages/TinyClosetPage'

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/map" replace />} />
        <Route path="record" element={<RecordPage />} />
        <Route path="emotion" element={<Navigate to="/record" replace />} />
        <Route path="map" element={<MapPage />} />
        <Route path="tarot" element={<Navigate to="/pet" replace />} />
        <Route path="tarot/draw" element={<Navigate to="/pet" replace />} />
        <Route path="pet" element={<PetChatPage />} />
        <Route path="pet/closet" element={<TinyClosetPage />} />
        <Route path="journal" element={<JournalPage />} />
        <Route path="me" element={<MePage />} />
        <Route path="login" element={<AuthPage mode="login" />} />
        <Route path="register" element={<AuthPage mode="register" />} />
      </Route>
      <Route path="*" element={<Navigate to="/map" replace />} />
    </Routes>
  )
}

export default App
