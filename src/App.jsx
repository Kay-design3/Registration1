import SignIn from './components/signin'
import Signup from './components/signup'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
       <section className="min-h-screen flex items-center justify-center font-mono bg-linear-to-r from-indigo-400 from-10% via-sky-600 via-50% to-indigo-600 to-100%">
          <div className="flex shadow-2xl md:w-3/4 rounded-lg overflow-hidden">
          
              <BrowserRouter>
                <Routes>
                  <Route path="/signin" element={<SignIn />} />
                  <Route path="/" element={<Signup />} />
                </Routes>
              </BrowserRouter>
            <div className="p-15 bg-indigo-800 text-white rounded-r-lg items-center flex max-md:hidden text-center ">
                <p className="text-lg">Enjoy building with React and Tailwind!</p>
             </div>
          </div>
        </section> 
    </>
  )
}

export default App
