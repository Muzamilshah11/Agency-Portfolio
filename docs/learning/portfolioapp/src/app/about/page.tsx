import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection animationType="fadeUp" className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">About Me</h1>
            <div className="w-24 h-1 bg-primary-600 mx-auto mb-8"></div>
          </AnimatedSection>

          <AnimatedSection animationType="fadeUp" className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-12">
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              Experienced AI Engineer specializing in ML, Agentic AI, and custom software. Skilled in Next.js, Python, TensorFlow.
            </p>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              With over 6 years of experience in AI and IT, I have developed a strong expertise in creating intelligent solutions 
              that solve complex problems. My work spans across machine learning, natural language processing, and building 
              scalable AI systems.
            </p>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              I am passionate about leveraging cutting-edge technologies to build innovative products that make a difference. 
              My approach combines technical excellence with a deep understanding of business needs to deliver solutions 
              that are both effective and sustainable.
            </p>
          </AnimatedSection>

          <AnimatedSection animationType="fadeUp" className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">Experience</h3>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">6+ Years</p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">In AI & IT</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">Specialties</h3>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">ML & AI</p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Development</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">Approach</h3>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">Innovation</p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Driven</p>
            </div>
          </AnimatedSection>
        </div>
      </main>
      <Footer />
    </div>
  );
}