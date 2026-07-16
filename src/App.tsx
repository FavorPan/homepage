import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'
import WritingPage from './pages/WritingPage'
import ContactPage from './pages/ContactPage'

// 文章页用懒加载，react-markdown 依赖只在访问 /writing/:slug 时才加载。
const ArticlePage = lazy(() => import('./pages/ArticlePage'))

function PageFallback() {
  return <div className="bg-black min-h-screen" />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="writing" element={<WritingPage />} />
          <Route
            path="writing/:slug"
            element={
              <Suspense fallback={<PageFallback />}>
                <ArticlePage />
              </Suspense>
            }
          />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
