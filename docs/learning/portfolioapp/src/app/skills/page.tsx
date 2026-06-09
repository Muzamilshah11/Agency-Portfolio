import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SkillBadge from '@/components/SkillBadge';
import AnimatedSection from '@/components/AnimatedSection';

export default function Skills() {
  const skills = [
    { name: 'Machine Learning', category: 'AI/ML' },
    { name: 'Python', category: 'Programming' },
    { name: 'TensorFlow', category: 'AI/ML' },
    { name: 'PyTorch', category: 'AI/ML' },
    { name: 'NLP', category: 'AI/ML' },
    { name: 'Next.js', category: 'Frontend' },
    { name: 'Tailwind', category: 'Frontend' },
    { name: 'Framer Motion', category: 'Frontend' },
    { name: 'React', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'TypeScript', category: 'Programming' },
    { name: 'Data Science', category: 'AI/ML' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection animationType="fadeUp" className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">Skills & Expertise</h1>
            <div className="w-24 h-1 bg-primary-600 mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              A comprehensive overview of my technical skills and expertise areas
            </p>
          </AnimatedSection>

          <AnimatedSection animationType="stagger" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="flex justify-center">
                <SkillBadge skill={skill.name} category={skill.category} />
              </div>
            ))}
          </AnimatedSection>
        </div>
      </main>
      <Footer />
    </div>
  );
}