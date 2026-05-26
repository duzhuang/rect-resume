import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProfileCard from './components/ProfileCard'
import InfoCard from './components/InfoCard'
import SkillCard from './components/SkillCard'
import ResumeCard from './components/ResumeCard'
import AboutCard from './components/AboutCard'
import ExperienceCard from './components/ExperienceCard'
import EducationCard from './components/EducationCard'
import ProjectCard from './components/ProjectCard'
import resumeData from './data/resumeData'


function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-night-900">
        <div className="max-w-6xl mx-auto p-4 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 左侧栏 */}
            <div className="space-y-6">
              <ProfileCard profile={resumeData.profile} />
              <ResumeCard profile={resumeData.profile} />
              <InfoCard info={resumeData.info} />
              <SkillCard skills={resumeData.skills} />              
            </div>
            {/* 右侧内容 */}
            <div className="lg:col-span-2 space-y-6">
              <AboutCard aboutMe={resumeData.profile.aboutMe} />
              <Routes>
                <Route path="/" element={<ExperienceCard experience={resumeData.experience} />} />
                <Route path="/education" element={<EducationCard education={resumeData.education} />} />
                <Route path="/projects" element={<ProjectCard projects={resumeData.projects} />} />
              </Routes>
            </div>
          </div>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
