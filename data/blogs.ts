export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // HTML content
  date: string;
  author: string;
  category: string;
  readTime: string;
}

export const blogs: BlogPost[] = [
  {
    id: '1',
    title: 'AI Agents: The Future of Automation',
    excerpt: 'Explore how autonomous AI agents are revolutionizing workflow automation and decision-making processes in modern enterprises.',
    date: 'Jan 15, 2026',
    author: 'Ratsaran T.',
    category: 'Artificial Intelligence',
    readTime: '5 min',
    content: `
      <p>The landscape of automation is shifting dramatically. While traditional automation relied on rigid, rule-based workflows, the emergence of <strong>AI Agents</strong> is introducing a new era of autonomy and adaptability.</p>
      
      <h3>What are AI Agents?</h3>
      <p>Unlike standard chatbots or scripts, AI Agents are capable of perceiving their environment, reasoning about tasks, and taking actions to achieve specific goals. They don't just follow instructions; they figure out <em>how</em> to solve problems.</p>
      
      <h3>Key Capabilities</h3>
      <ul>
        <li><strong>Planning:</strong> Breaking down complex goals into manageable steps.</li>
        <li><strong>Tool Use:</strong> Interacting with APIs, databases, and software applications.</li>
        <li><strong>Memory:</strong> Retaining context over long conversations or workflows.</li>
      </ul>

      <h3>Impact on Enterprise</h3>
      <p>From customer support agents that can process refunds to coding assistants that can scaffold entire projects, AI agents are acting as force multipliers for human productivity.</p>
    `
  },
  {
    id: '2',
    title: 'Getting Started with RAG',
    excerpt: 'A comprehensive guide to Retrieval-Augmented Generation and how it bridges the gap between LLMs and your proprietary data.',
    date: 'Jan 10, 2026',
    author: 'Ratsaran T.',
    category: 'AI Engineering',
    readTime: '7 min',
    content: `
      <p>Large Language Models (LLMs) are powerful, but they have a knowledge cutoff and lack access to your private data. <strong>Retrieval-Augmented Generation (RAG)</strong> is the architecture that solves this problem.</p>

      <h3>How RAG Works</h3>
      <ol>
        <li><strong>Retrieval:</strong> When a user asks a question, the system searches your knowledge base (vector database) for relevant context.</li>
        <li><strong>Augmentation:</strong> This retrieved context is combined with the user's prompt.</li>
        <li><strong>Generation:</strong> The LLM generates an answer based on the augmented prompt, ensuring accuracy and relevance.</li>
      </ol>

      <h3>Why use RAG?</h3>
      <p>It significantly reduces hallucinations and allows personalized responses based on company-specific documentation, emails, or codebases without the need for expensive fine-tuning.</p>
    `
  },
  {
    id: '3',
    title: 'Modern Web Development with Next.js 14',
    excerpt: 'Deep dive into the latest features of Next.js 14, including Server Actions, App Router stability, and performance optimizations.',
    date: 'Jan 05, 2026',
    author: 'Ratsaran T.',
    category: 'Web Development',
    readTime: '6 min',
    content: `
      <p>Next.js 14 has solidified the App Router as the default way to build React applications. It brings performance and developer experience to the forefront.</p>

      <h3>Server Actions</h3>
      <p>Gone are the days of manually creating API endpoints for every form submission. With Server Actions, you can execute server-side code directly from your components, simplifying data mutation stories significantly.</p>

      <h3>Partial Prerendering</h3>
      <p>Next.js 14 introduces Partial Prerendering (PPR), a hybrid rendering model that combines specific static shell generation with dynamic content streaming. This gives users the best of both worlds: instant initial paint and dynamic personalization.</p>
    `
  },
  {
    id: '4',
    title: 'Optimizing Business with Power Automate',
    excerpt: 'Learn strategies to identify bottlenecks and implement effective RPA solutions using Microsoft Power Automate.',
    date: 'Dec 28, 2025',
    author: 'Ratsaran T.',
    category: 'RPA',
    readTime: '4 min',
    content: `
      <p>Robotic Process Automation (RPA) is not about replacing humans; it's about taking the robot out of the human. Microsoft Power Automate provides a low-code platform to streamline repetitive tasks.</p>

      <h3>Identifying Candidates for Automation</h3>
      <p>The best processes to automate are:</p>
      <ul>
        <li>Highly repetitive and volume-intensive.</li>
        <li>Rule-based with few exceptions.</li>
        <li>Prone to human error.</li>
      </ul>

      <h3>Implementation Strategy</h3>
      <p>Start small (Lean approach). Automate a single, high-impact workflow—like invoice processing or employee onboarding—to demonstrate ROI before scaling to complex cross-departmental automations.</p>
    `
  },
  {
    id: '5',
    title: 'Data Warehousing Fundamentals',
    excerpt: 'Understanding the core concepts of data warehousing, ETL pipelines, and how they support business intelligence.',
    date: 'Dec 20, 2025',
    author: 'Ratsaran T.',
    category: 'Data Engineering',
    readTime: '8 min',
    content: `
      <p>Data is the new oil, but it needs to be refined. A <strong>Data Warehouse</strong> is that refinery—a centralized repository for integrated data from one or more disparate sources.</p>

      <h3>ETL vs ELT</h3>
      <p>Traditionally, we used <strong>ETL</strong> (Extract, Transform, Load) to clean data before storage. With adoption of cloud data warehouses like Snowflake and BigQuery, <strong>ELT</strong> (Extract, Load, Transform) has gained popularity, leveraging the power of the destination database for transformations.</p>

      <h3>Star Schema</h3>
      <p>Organizing data into Fact tables (events) and Dimension tables (context) allows for efficient querying and is the backbone of most BI reporting tools notably Power BI.</p>
    `
  }
];

export const getBlogById = (id: string): BlogPost | undefined => {
  return blogs.find((blog) => blog.id === id);
};
