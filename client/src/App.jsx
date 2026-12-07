import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Home from './pages/Home.jsx'
import useGetCurrentUser from './hooks/useCurrentUser.jsx'
export const serverUrl = "https://genweb-ai-cdnr.onrender.com"
import { useSelector } from 'react-redux'
import Dashboard from './pages/Dashboard'
import Generate from './pages/Generate'
import { useNavigate } from 'react-router-dom'
import WebsiteEditor from './pages/Editor.jsx'
import LiveSite from './pages/LiveSite'
import Pricing from './pages/Pricing.jsx'
export default function App() {
  useGetCurrentUser()
  const { userData } = useSelector(state => state.user)
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/dashboard' element={userData ? <Dashboard /> : <Home />} />
        <Route path='/generate' element={userData ? <Generate /> : <Home />} />
        <Route path='/editor/:id' element={userData ? <WebsiteEditor /> : <Home />} />
        <Route path='/site/:id' element={<LiveSite />} />
        <Route path='/pricing' element={<Pricing />}></Route>
      </Routes>
    </BrowserRouter>
  )
}
