
import { Navigate, Route, Routes } from 'react-router'
import './App.css'
import Offices from './components/Offices'
import Office from './components/Office'

function App() {
  

  return (
    <>
      <Routes>
        <Route path="*" element={<Navigate to="/" replace/>}/>
        <Route path="/" element={<Offices/>}/>
        <Route path="/offices/new" element={<Office/>}/>
      </Routes>
    </>
  )
}

export default App
