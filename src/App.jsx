import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import './App.css'
import Navbar from './component/Navbar'
import Home from './component/Home'
import Paste from './component/Paste'
import ViewPaste from './component/ViewPaste'

const router = createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div>
        <Navbar></Navbar>
        <Home></Home>
      </div>
    },
    {
      path:"/paste",
      element:
      <div>
        <Navbar></Navbar>
        <Paste></Paste>
      </div>
    },
    {
      path:"/paste/:id",
      element:
      <div>
        <Navbar></Navbar>
        <ViewPaste></ViewPaste>
      </div>
    },
  ]
)

function App() {

  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App
