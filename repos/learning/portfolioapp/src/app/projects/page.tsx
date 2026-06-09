import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import AnimatedSection from '@/components/AnimatedSection';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'AI Chatbot App',
      description: 'An intelligent chatbot using natural language processing and machine learning to provide human-like interactions.',
      githubUrl: 'https://github.com/muzammilshah/ai-chatbot'
    },
    {
      id: 2,
      title: 'Predictive Analytics Platform',
      description: 'A machine learning platform that analyzes data patterns to predict future trends and behaviors.',
      githubUrl: 'https://github.com/muzammilshah/predictive-analytics'
    },
    {
      id: 3,
      title: 'Computer Vision System',
      description: 'Real-time object detection and recognition system using deep learning algorithms.',
      githubUrl: 'https://github.com/muzammilshah/computer-vision'
    },
    {
      id: 4,
      title: 'Recommendation Engine',
      description: 'Personalized recommendation system using collaborative filtering and content-based algorithms.',
      githubUrl: 'https://github.com/muzammilshah/recommendation-engine'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection animationType="fadeUp" className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">Projects</h1>
            <div className="w-24 h-1 bg-primary-600 mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              A showcase of my recent projects and technical work
            </p>
          </AnimatedSection>

          <AnimatedSection animationType="stagger" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                githubUrl={project.githubUrl}
              />
            ))}
          </AnimatedSection>
        </div>
      </main>
      <Footer />
    </div>
  );
}