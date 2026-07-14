import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<AddTeam />}></Route>
          <Route path='/view-teams' element={<ViewTeams />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
