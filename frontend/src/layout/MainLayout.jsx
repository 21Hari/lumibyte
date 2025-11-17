import Sidebar from '../components/Sidebar.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'

const MainLayout = ({ children }) =>
(
  <div className="flex h-screen">
    <Sidebar />
    <div className="flex-1 flex flex-col bg-surface text-foreground">
      <div className="w-full p-4 border-b border-border bg-surface flex items-center justify-between">
        <div className="text-lg font-semibold">Lumibyte — Chat App</div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        {children}
      </div>
    </div>
  </div>
)


export default MainLayout
