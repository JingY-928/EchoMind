import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { AuthPage } from './pages/AuthPage'
import { ChatPage } from './pages/ChatPage'
import { MapPage } from './pages/MapPage'
import { MePage } from './pages/MePage'
import { MissionDetailPage } from './pages/MissionDetailPage'
import { PetPage } from './pages/PetPage'
import { RecordPage } from './pages/RecordPage'

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/map" replace />} />
        <Route path="record" element={<RecordPage />} />
        <Route path="emotion" element={<Navigate to="/record" replace />} />
        <Route path="map" element={<MapPage />} />
        <Route path="missions/:missionId" element={<MissionDetailPage />} />
        <Route path="tarot" element={<Navigate to="/pet" replace />} />
        <Route path="tarot/draw" element={<Navigate to="/pet" replace />} />
        <Route path="pet" element={<PetPage />} />
        <Route path="chat" element={<ChatPage />} />
        <Route path="chat/thread/:threadId" element={<ChatPage />} />
        <Route path="pet/closet" element={<Navigate to="/pet?tab=wardrobe" replace />} />
        <Route path="journal" element={<Navigate to="/me?tab=journal" replace />} />
        <Route path="me" element={<MePage />} />
        <Route path="login" element={<AuthPage mode="login" />} />
        <Route path="register" element={<AuthPage mode="register" />} />
      </Route>
      <Route path="*" element={<Navigate to="/map" replace />} />
    </Routes>
  )
}

export default App
