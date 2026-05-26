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
    { icon: "ComputerDesktopIcon", name: "工作类型", value: "全职/全职" },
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
      badge: "/qinghua.png",
      start: "2018-09",
      end: "2022-06",
      url: "https://www.example.edu.cn"
    },
    {
      college: "YY 中学",
      course: "高中",
      start: "2015-09",
      end: "2018-06",
      url: "https://www.example2.edu.cn"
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
    },
    {
      name: "电商平台前端",
      description: "基于 Next.js 的电商网站，支持 SSR 和静态生成",
      language: "TypeScript",
      stars: 45,
      forks: 12,
      url: "https://github.com/yourname/ecommerce"
    },
    {
      name: "数据可视化面板",
      description: "使用 ECharts 和 React 构建的数据分析仪表板",
      language: "JavaScript",
      stars: 23,
      forks: 5,
      url: "https://github.com/yourname/dashboard"
    },
    {
      name: "API 网关服务",
      description: "基于 Node.js 的微服务 API 网关",
      language: "JavaScript",
      stars: 67,
      forks: 18,
      url: "https://github.com/yourname/api-gateway"
    },
    {
      name: "移动端 UI 组件库",
      description: "React Native 跨平台 UI 组件库",
      language: "TypeScript",
      stars: 156,
      forks: 34,
      url: "https://github.com/yourname/mobile-ui"
    }
  ]
}

export default resumeData
