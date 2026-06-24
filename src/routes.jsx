import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Donate from './pages/Donate'
import AboutUs from './pages/AboutUs'
import Team from './pages/Team'
import Partners from './pages/Partners'
import ShareYourStory from './pages/ShareYourStory'
import HowWeWork from './pages/HowWeWork'
import WhoWeAre from './pages/WhoWeAre'
import WhatWeDo from './pages/WhatWeDo'
import WhereWeWork from './pages/WhereWeWork'
import GetInTouch from './pages/GetInTouch'
import StrategicPlan from './pages/StrategicPlan'
import OurProfile from './pages/OurProfile'
import News from './pages/News'
import GalleryPage from './pages/GalleryPage'
import DashboardLayout from './layouts/DashboardLayout'
import SubscriberPage from './pages/SubscriberPage'
import StoryPage from './pages/StoryPage'
import UserPage from './pages/UserPage'
import Tickets from './pages/Tickets'
import NewsletterPage from './pages/NewsletterPage'

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/donate' element={<Donate />} />
        <Route path='/about' element={<AboutUs />} />
        <Route path='/partners' element={<Partners />} />
        <Route path='/team' element={<Team />} />
        <Route path='/share-your-story' element={<ShareYourStory />} />
        <Route path='/how-we-work' element={<HowWeWork />} />
        <Route path='/what-we-do' element={<WhatWeDo />} />
        <Route path='/where-we-work' element={<WhereWeWork />} />
        <Route path='/strategic-plan' element={<StrategicPlan />} />
        <Route path='/our-profile' element={<OurProfile />} />
        <Route path='/contact' element={<GetInTouch />} />
        <Route path='/news' element={<News />} />
        <Route path='/who-we-are' element={<WhoWeAre />} />
        <Route path='/gallery' element={<GalleryPage />} />
        <Route path="/subscribers" element={<SubscriberPage />} />
        <Route path="/stories" element={<StoryPage />} />
        <Route path="/users" element={<UserPage />} />
        <Route path='/tickets' element={<Tickets />} />
        <Route path="/newsletter" element={<NewsletterPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes