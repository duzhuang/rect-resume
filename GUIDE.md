# React 简历项目 - 从零开始搭建指南

## 项目介绍

参考 [vue-resume](https://github.com/lannodev/vue-resume) 项目，用 React 重新实现一个功能完整的个人简历网站。

## 技术栈

- **React 19** - 前端 UI 框架
- **Vite** - 构建工具
- **Tailwind CSS 4** - 样式框架
- **React Router** - 路由管理
- **Heroicons** - 图标库

## 功能清单

- 响应式布局（手机单栏，桌面三栏）
- 暗色模式切换
- 头像放大查看
- 标签页切换（经历 / 教育 / 项目）
- 列表分页
- 技能标签展示
- 社交链接

---

## 第一步：初始化项目 ✅ 已完成

```bash
npm create vite@latest . -- --template react
npm install
```

---

## 第二步：安装依赖 ✅ 已完成

```bash
npm install -D tailwindcss @tailwindcss/vite
npm install react-router-dom @heroicons/react
```

**依赖说明：**
- `react-router-dom` - 页面路由，实现标签页切换
- `@heroicons/react` - 图标组件库

---

## 第三步：配置 Tailwind CSS ✅ 已完成

编辑 `vite.config.js`：

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

编辑 `src/index.css`：

```css
@import "tailwindcss";
```

---

## 第四步：创建数据模型

创建 `src/data/resumeData.js`，包含所有简历数据：

```js
const resumeData = {
  profile: {
    name: "张三",
    job: "前端开发工程师",
    avatar: "/avatar.png",
    aboutMe: "热爱前端开发，专注于 React 生态系统，追求优秀的用户体验。拥有 3 年前端开发经验，擅长构建高性能、可维护的 Web 应用。",
    socialNetwork: [
      { name: "GitHub", url: "https://github.com/yourname" },
      { name: "LinkedIn", url: "https://linkedin.com/in/yourname" },
      { name: "Twitter", url: "https://twitter.com/yourname" }
    ]
  },

  info: [
    { icon: "EnvelopeIcon", name: "邮箱", value: "your-email@example.com" },
    { icon: "PhoneIcon", name: "电话", value: "138-0000-0000" },
    { icon: "MapPinIcon", name: "地点", value: "北京" },
    { icon: "CalendarIcon", name: "生日", value: "1998-01-01" }
  ],

  skills: ["React", "JavaScript", "TypeScript", "HTML/CSS", "Tailwind CSS", "Git", "Node.js", "Vue"],

  languages: [
    { name: "中文", level: "母语" },
    { name: "英语", level: "流利" }
  ],

  experience: [
    {
      job: "高级前端开发工程师",
      company: "XX 科技有限公司",
      location: "北京",
      workType: "全职",
      start: "2023-01",
      end: "至今",
      description: "负责公司核心产品的前端架构设计和开发，带领 3 人小组完成多个重要项目。"
    },
    {
      job: "前端开发工程师",
      company: "YY 互联网公司",
      location: "上海",
      workType: "全职",
      start: "2022-06",
      end: "2022-12",
      description: "参与电商平台的前端开发，负责商品详情页和购物车模块。"
    }
  ],

  education: [
    {
      college: "XX 大学",
      course: "计算机科学与技术 · 本科",
      start: "2018-09",
      end: "2022-06",
      url: "https://www.example.edu.cn"
    }
  ],

  certificates: [
    {
      course: "前端开发工程师认证",
      school: "XX 认证机构",
      issueDate: "2023-05",
      expirationDate: "2026-05",
      credentialCode: "FE-2023-XXXX",
      url: "https://verify.example.com"
    }
  ],

  projects: [
    {
      name: "个人简历网站",
      description: "使用 React + Tailwind CSS 构建的响应式简历网站",
      language: "JavaScript",
      stars: 12,
      forks: 3,
      url: "https://github.com/yourname/resume"
    },
    {
      name: "任务管理工具",
      description: "一个简洁的 Todo 应用，支持拖拽排序和分类",
      language: "TypeScript",
      stars: 8,
      forks: 2,
      url: "https://github.com/yourname/todo-app"
    }
  ]
}

export default resumeData
```

---

## 第五步：创建组件

### 组件结构

```
src/components/
├── ProfileCard.jsx      # 头像、姓名、职位、社交链接
├── InfoCard.jsx         # 个人信息（邮箱、电话等）
├── SkillCard.jsx        # 技能标签
├── LanguageCard.jsx     # 语言能力
├── ResumeCard.jsx       # 下载简历按钮
├── AboutCard.jsx        # 关于我 + 标签页导航
├── ExperienceCard.jsx   # 工作经历
├── EducationCard.jsx    # 教育背景
├── CertificateCard.jsx  # 证书
├── ProjectCard.jsx      # 项目经验
├── Card.jsx             # 通用卡片容器
└── Pagination.jsx       # 分页组件
```

### 5.1 通用卡片组件 `src/components/Card.jsx`

```jsx
function Card({ children, className = '' }) {
  return (
    <div className={`rounded-xl bg-white p-7 dark:bg-night-800 ${className}`}>
      {children}
    </div>
  )
}

export default Card
```

**学习点：**
- 这是一个通用容器组件，所有卡片都用它包裹
- `className` 参数允许外部追加样式
- `dark:bg-night-800` 是暗色模式下的背景色

### 5.2 头像卡片 `src/components/ProfileCard.jsx`

```jsx
import Card from './Card'

function ProfileCard({ profile }) {
  return (
    <Card>
      <div className="flex flex-col items-center">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-24 h-24 rounded-full object-cover mb-4"
        />
        <h1 className="text-xl font-bold">{profile.name}</h1>
        <p className="text-gray-500 dark:text-gray-400">{profile.job}</p>
        <div className="flex gap-3 mt-4">
          {profile.socialNetwork.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-amber-500 transition-colors"
            >
              {social.name}
            </a>
          ))}
        </div>
      </div>
    </Card>
  )
}

export default ProfileCard
```

### 5.3 信息卡片 `src/components/InfoCard.jsx`

```jsx
import { EnvelopeIcon, PhoneIcon, MapPinIcon, CalendarIcon } from '@heroicons/react/24/outline'
import Card from './Card'

const iconMap = {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  CalendarIcon,
}

function InfoCard({ info }) {
  return (
    <Card>
      <h2 className="text-lg font-bold mb-4">个人信息</h2>
      <div className="space-y-3">
        {info.map((item, index) => {
          const Icon = iconMap[item.icon]
          return (
            <div key={index} className="flex items-center gap-3">
              {Icon && <Icon className="w-5 h-5 text-amber-500" />}
              <div>
                <p className="text-xs text-gray-500">{item.name}</p>
                <p className="text-sm">{item.value}</p>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

export default InfoCard
```

**学习点：**
- `iconMap` 把字符串映射到组件，实现动态图标
- Heroicons 提供了现成的图标组件

### 5.4 技能卡片 `src/components/SkillCard.jsx`

```jsx
import Card from './Card'

function SkillCard({ skills }) {
  return (
    <Card>
      <h2 className="text-lg font-bold mb-4">技能</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="inline-flex rounded-lg bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </Card>
  )
}

export default SkillCard
```

### 5.5 关于我 + 标签页导航 `src/components/AboutCard.jsx`

```jsx
import { NavLink } from 'react-router-dom'
import Card from './Card'

function AboutCard({ aboutMe }) {
  const navItems = [
    { to: '/', label: '经历' },
    { to: '/education', label: '教育' },
    { to: '/projects', label: '项目' },
  ]

  return (
    <Card>
      <h2 className="text-lg font-bold mb-4">关于我</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6">{aboutMe}</p>
      <nav className="flex gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-amber-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-night-700 dark:text-gray-300'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </Card>
  )
}

export default AboutCard
```

**学习点：**
- `NavLink` 是 React Router 提供的导航组件
- `isActive` 参数告诉当前路由是否激活
- 根据激活状态切换样式

### 5.6 工作经历 `src/components/ExperienceCard.jsx`

```jsx
import Card from './Card'

function ExperienceCard({ experience }) {
  return (
    <Card>
      <h2 className="text-lg font-bold mb-4">工作经历</h2>
      <div className="space-y-4">
        {experience.map((exp, index) => (
          <div
            key={index}
            className="border-b border-dashed border-gray-200 dark:border-night-600 pb-4 last:border-0"
          >
            <h3 className="font-semibold">{exp.job}</h3>
            <p className="text-sm text-gray-500">
              {exp.company} · {exp.location} · {exp.workType}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {exp.start} - {exp.end}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default ExperienceCard
```

### 5.7 教育背景 `src/components/EducationCard.jsx`

```jsx
import Card from './Card'

function EducationCard({ education }) {
  return (
    <Card>
      <h2 className="text-lg font-bold mb-4">教育背景</h2>
      <div className="space-y-4">
        {education.map((edu, index) => (
          <div
            key={index}
            className="border-b border-dashed border-gray-200 dark:border-night-600 pb-4 last:border-0"
          >
            <h3 className="font-semibold">{edu.college}</h3>
            <p className="text-sm text-gray-500">{edu.course}</p>
            <p className="text-xs text-gray-400 mt-1">
              {edu.start} - {edu.end}
            </p>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default EducationCard
```

### 5.8 项目经验 `src/components/ProjectCard.jsx`

```jsx
import { StarIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline'
import Card from './Card'

function ProjectCard({ projects }) {
  return (
    <Card>
      <h2 className="text-lg font-bold mb-4">项目经验</h2>
      <div className="space-y-4">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border-b border-dashed border-gray-200 dark:border-night-600 pb-4 last:border-0"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{project.name}</h3>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-500 hover:text-amber-600"
              >
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </a>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              {project.description}
            </p>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-xs text-gray-500">{project.language}</span>
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <StarIcon className="w-3 h-3" />
                {project.stars}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default ProjectCard
```

---

## 第六步：组装页面布局

编辑 `src/App.jsx`：

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProfileCard from './components/ProfileCard'
import InfoCard from './components/InfoCard'
import SkillCard from './components/SkillCard'
import LanguageCard from './components/LanguageCard'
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
              <InfoCard info={resumeData.info} />
              <SkillCard skills={resumeData.skills} />
              <LanguageCard languages={resumeData.languages} />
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
```

**学习点：**
- `BrowserRouter` 包裹整个应用，启用路由
- `Routes` 和 `Route` 定义路由规则
- `grid grid-cols-1 lg:grid-cols-3` 实现响应式布局

---

## 第七步：添加暗色模式

### 7.1 创建主题切换 Hook

创建 `src/hooks/useTheme.js`：

```jsx
import { useState, useEffect } from 'react'

function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const toggle = () => setIsDark(prev => !prev)

  return { isDark, toggle }
}

export default useTheme
```

**学习点：**
- `useState` 的函数参数只在首次渲染执行（惰性初始化）
- `useEffect` 在 isDark 变化时更新 DOM 和 localStorage
- 自定义 Hook 以 `use` 开头

### 7.2 在 ProfileCard 中添加切换按钮

在 `ProfileCard.jsx` 中加入：

```jsx
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline'
import useTheme from '../hooks/useTheme'

// 在组件内部
const { isDark, toggle } = useTheme()

// 在 JSX 中添加按钮
<button onClick={toggle} className="...">
  {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
</button>
```

---

## 第八步：运行和调试

```bash
npm run dev
```

打开浏览器访问 `http://localhost:5173`

---

## 进阶练习

完成基础版后，可以尝试：

1. **分页功能** - 给经历、项目列表添加分页
2. **头像放大** - 点击头像弹出大图
3. **国际化** - 支持中英文切换
4. **动画效果** - 添加过渡动画

---

## 学习资源

- [React 官方文档](https://react.dev)
- [Tailwind CSS 文档](https://tailwindcss.com)
- [React Router 文档](https://reactrouter.com)
- [Heroicons 图标库](https://heroicons.com)
