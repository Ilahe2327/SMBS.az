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
import AdminDashboard from '../pages/AdminDashboard'
import AdminSidebar from '@/components/Admin/AdminSidebar'
import AdminComingSoon from '@/components/Admin/AdminComingSoon'
import CareerAdvice from '@/pages/CareerAdvice'
import BlogDetail from '@/pages/BlogDetail'
import NotFoundPage from '@/pages/NotFoundPage'
import UnauthorizedPage from '@/pages/UnauthorizedPage'
import { ScrollToTop } from '@/ScrollToTop'

function AppRoutes() {
    return (
        <>
            <ScrollToTop />
            
            <Routes>
                <Route element={<Layout />}>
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
                    </Route>

                    <Route element={<AdminSidebar />}>
                        <Route path='/admin' element={<AdminDashboard />} />
                        <Route path='/admin/trainings' element={<AdminComingSoon title='Təlimlərin idarəetməsi' description='Burada təlimlər əlavə etmək, redaktə etmək və arxivləmək mümkün olacaq.' />} />
                        <Route path='/admin/students' element={<AdminComingSoon title='Tələbələrin idarəetməsi' description='Bu bölmədə tələbə siyahısı, nəticələr və sertifikat nəzarəti yerləşəcək.' />} />
                        <Route path='/admin/trainers' element={<AdminComingSoon title='Təlimçilərin idarəetməsi' description='Təlimçi profilləri və proqram əlaqələndirməsi bu hissəyə əlavə olunacaq.' />} />
                        <Route path='/admin/settings' element={<AdminComingSoon title='Admin ayarları' description='Sistem parametrləri, rollar və icazələr gələcəkdə burada idarə olunacaq.' />} />
                    </Route>
    
                <Route path='/unauthorized' element={<UnauthorizedPage />} />
                <Route path='*' element={<NotFoundPage />} />
            </Routes>
        </>
        </>
    )
}

export default AppRoutes