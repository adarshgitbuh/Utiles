import React, { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import TextForm from './components/TextForm';
import About from './components/About';
import Alert from './components/Alert';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';


function App() {
  const [mode, setMode] = useState('light');
  const[alert, setAlert] = useState()

  let toggleMode = () => {
    if(mode == 'light'){
      setMode('dark');
      document.body.style.backgroundColor = 'grey'
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
    }
  }
  return (
    <>
   <BrowserRouter>
    <Navbar title="Titiles" HomeADD="Home" about="About titles" mode={mode} toggleMode={toggleMode}/>
    <Alert alert="This is an aleart"/>
    <div className="container my-4">
       <Routes>
        <Route exact path="/about" element={<About />} />
        <Route  path="/" element={<TextForm heading="Enter the text to Analyse"/>} />
      </Routes>
     <About/>
    </div>
    </BrowserRouter>
    </>
  );
}

export default App
