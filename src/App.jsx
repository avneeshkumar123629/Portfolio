import './App.css'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Project from './components/Project'
import Layout from './components/Layout'
import Footer from './components/footer'
import {createBrowserRouter ,RouterProvider } from 'react-router-dom'

const router = createBrowserRouter(
  [
    {path : "/" ,
     element : <Layout />, 
     children:[
      { path: 'home', element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'skills', element: <Skills /> },
      { path: 'project', element: <Project /> },
       { index: true,    element: <Home /> }
     ]
    }
   
  ]
)
function App() {

  return (
    <>
       <RouterProvider router={router}/>
        <Footer/>
      
    </>
  )
}

export default App
