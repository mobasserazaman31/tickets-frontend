import './App.css'
import { Outlet, useNavigation } from 'react-router'
import Navbar from './components/Navbar'

function App() {
  const navigation = useNavigation()

  return (
    <div>
      <Navbar/>
      <main>
        {navigation.state === 'loading' && <p className="container" role="status">Loading page...</p>}
        <Outlet />
      </main>
    </div>
  )
}

export default App
