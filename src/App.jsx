import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'
import TodoList from './components/TodoList'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/Registerpage'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import DashboardPage from './pages/DasboardPage'

function CallName(props){

  return (
    <>
      <h1>Hello {props.name}</h1>
      <h1>Alamat {props.alamat}</h1>
    </>
  )
}
function User({name, phone}){
  return (
    <>
      <h1>Nama {name}</h1>
      <h1>phone {phone}</h1>
    </>
  )
}

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
