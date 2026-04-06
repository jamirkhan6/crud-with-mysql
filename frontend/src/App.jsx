import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Students from './components/students'
import CreateStudent from './components/createStudent'
import UpdateStudent from './components/updateStudent'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Students />}></Route>
          <Route path='/create' element={<CreateStudent />}></Route>
          <Route path='/update/:id' element={<UpdateStudent />}></Route>
          {/* <Route path='/delete/:id' element={}></Route> */}
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
