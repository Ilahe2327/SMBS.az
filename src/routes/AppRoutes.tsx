import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import Home from '../pages/Home'
import About from '../pages/About'
import Trainings from '@/pages/Trainings'
import Trainers from '@/pages/Trainers'
import Students from '@/pages/Students'
import Contact from '@/pages/Contact'
import Blog from '@/pages/Blog'
import TrainingDetail from '@/pages/TrainingDetail'
import TrainerDetail from '@/pages/TrainerDetail'
import CareerAdvice from '@/pages/CareerAdvice'
import { ScrollRestoration } from 'react-router-dom';
import { ScrollToTop } from '@/ScrollToTop'
import BlogDetail from '@/pages/BlogDetail'
function AppRoutes() {
    return (
        <div>
            <Layout>
                <ScrollToTop />
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/Haqqımızda' element={<About />} />
                    <Route path='/Təlimlər' element={<Trainings />} />
                    <Route path='/TelimDetail/:id' element={<TrainingDetail />} />
                    <Route path='/TelimciDetail/:id' element={<TrainerDetail />} />
                    <Route path='/Təlimçilər' element={<Trainers />} />
                    <Route path='/Tələbələr' element={<Students />} />
                    <Route path='/Bloglar' element={<Blog />} />
                    <Route path='/BlogDetail/:id' element={<BlogDetail />} />
                    <Route path='/Karyera-Meslehetleri' element={<CareerAdvice />} />
                    <Route path='/Əlaqə' element={<Contact />} />
                </Routes>
            </Layout>
        </div>
    )
}

export default AppRoutes