import React from 'react'
import Navbar from './components/Navbar'
import Form from './components/Form'
import About from './components/About'
import Service from './components/Service'
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Login from './components/Login'
import Signup from './components/Signup'
import Contact from './components/Contact'

const App = () => {
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        // transition={Bounce}
      />
      <Navbar />

      <div>
        <Routes>
          <Route path='/' element={<Form />} />
          <Route path='/form' element={<Form />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/about' element={<About />} />
          <Route path='/service' element={<Service />} />
          <Route path='/contact' element={<Contact />}/>

        </Routes>
      </div>
    </BrowserRouter>

  )
}

export default App