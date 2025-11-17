import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layout/MainLayout.jsx'
import Home from './pages/Home.jsx'
import ChatPage from './pages/ChatPage.jsx'

const App = () =>
(
  <BrowserRouter>
    <MainLayout>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/chat/:sessionId' element={<ChatPage />} />
      </Routes>
    </MainLayout>
  </BrowserRouter>
)


export default App
