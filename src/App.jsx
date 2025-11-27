import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/homePage'
import CommitteePage from './pages/commiteePage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/comite" element={<CommitteePage />} />
      </Routes>
    </Router>
  )
}

export default App