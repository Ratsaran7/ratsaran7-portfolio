export const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Full Stack',
    date: 'Jan 2025',
    repoUrl: 'https://github.com/example/repo',
    liveUrl: 'https://example.com',
    description: 'A comprehensive e-commerce solution built with Next.js, featuring real-time inventory management, stripe payment integration, and a custom admin dashboard for seamless product control.',
    features: [
        'Real-time inventory tracking',
        'Secure Stripe payments',
        'Custom Admin Dashboard',
        'Responsive Mobile Design'
    ],
    techStack: ['Next.js', 'TypeScript', 'TailwindCSS', 'PostgreSQL', 'Stripe'],
    fullContent: `
      <p class="mb-4">This project was built to address the scalability issues of traditional e-commerce platforms. We utilized Next.js for server-side rendering, ensuring lightning-fast page loads and optimal SEO performance.</p>
      <p class="mb-4">The architecture focuses on modularity, allowing new payment gateways and shipping providers to be plugged in with minimal code changes. State management is handled via Zustand for a lightweight yet powerful user experience.</p>
    `,
    imageUrl: '/project-1.jpg',
    gallery: ['/p1-1.jpg', '/p1-2.jpg', '/p1-3.jpg']
  },
  {
    id: 2,
    title: 'Task Management App',
    category: 'Productivity',
    date: 'Dec 2024',
    repoUrl: 'https://github.com/example/task-app',
    liveUrl: 'https://example-task.com',
    description: 'A smart task manager that uses AI to prioritize daily activities. Features include drag-and-drop organization, calendar focus modes, and team collaboration tools.',
    features: [
        'AI Priority Sorting',
        'Drag-and-Drop Kanban',
        'Team Collaboration',
        'Dark Mode Support'
    ],
    techStack: ['React', 'Redux', 'Node.js', 'MongoDB', 'OpenAI API'],
    fullContent: '<p>Standard task managers often lack context. This app uses NLP to understand the urgency of tasks based on their descriptions and deadlines, automatically sorting them into a "Focus Mode" view for the user.</p>',
    imageUrl: '/project-2.jpg',
    gallery: []
  },
   {
    id: 3,
    title: 'Financial Dashboard',
    category: 'Fintech',
    date: 'Nov 2024',
    repoUrl: '#',
    liveUrl: '#',
    description: 'Real-time data visualization tool for tracking investments and market trends. Includes interactive charts using Recharts and secure authentication flows.',
    features: ['Real-time Websockets', 'Interactive Charts', 'Secure Auth', 'Export Reports'],
    techStack: ['Next.js', 'Recharts', 'Firebase', 'TailwindCSS'],
    fullContent: '<p>Visualization of complex financial data using D3.js and Recharts. The dashboard processes thousands of data points per second to provide real-time market insights.</p>',
    imageUrl: '/project-3.jpg',
    gallery: []
  },
  {
    id: 4,
    title: 'Social Media Sentiment Analysis',
    category: 'AI / ML',
    date: 'Oct 2024',
    repoUrl: '#',
    liveUrl: '#',
    description: 'Python-based machine learning model that analyzes brand sentiment across social media platforms, providing actionable insights through a web-based dashboard.',
    features: ['Sentiment Scoring', 'Keyword Tracking', 'Trend Analysis', 'Auto-Reporting'],
    techStack: ['Python', 'Scikit-learn', 'Flask', 'React'],
    fullContent: '<p>Built with Python and Scikit-learn to analyze Twitter/X feeds in real-time. It categorizes mentions into Positive, Neutral, or Negative sentiment with 85% accuracy.</p>',
    imageUrl: '/project-4.jpg',
    gallery: []
  },
  {
    id: 5,
    title: 'Portfolio Website V1',
    category: 'Design',
    date: 'Sep 2024',
    repoUrl: '#',
    liveUrl: '#',
    description: 'The first iteration of my personal portfolio, focusing on minimalism and typography. A great study in clean code and CSS architecture.',
    features: ['Minimalist Design', 'Fast Loading', 'SEO Optimized', 'Accessible'],
    techStack: ['HTML', 'SASS', 'JavaScript'],
    fullContent: '<p>A classic design focusing on accessibility and performance. This version achieved a perfect 100 Lighthouse score.</p>',
    imageUrl: '/project-5.jpg',
    gallery: []
  }
];
