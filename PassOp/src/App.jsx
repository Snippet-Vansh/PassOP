import './App.css'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Footer from './components/Footer'

function App() { 
  return (
    <div className="min-h-screen bg-[#f6f8fc]">
      <Navbar />
      <main className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.12),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(14,165,233,0.10),transparent_22%)]"
        />
        <Manager />
      </main>
      <Footer />
    </div>
  )
}

export default App