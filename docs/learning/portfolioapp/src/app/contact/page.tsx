import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import AnimatedSection from '@/components/AnimatedSection';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

export default function Contact() {
  const contactInfo = [
    {
      icon: <FaEnvelope className="text-2xl" />,
      label: 'Email',
      value: 'muzammil@example.com',
      url: 'mailto:muzammil@example.com'
    },
    {
      icon: <FaLinkedin className="text-2xl" />,
      label: 'LinkedIn',
      value: '/in/muzs',
      url: 'https://linkedin.com/in/muzs'
    },
    {
      icon: <FaGithub className="text-2xl" />,
      label: 'GitHub',
      value: 'github.com/muzammilshah',
      url: 'https://github.com/muzammilshah'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection animationType="fadeUp" className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">Contact Me</h1>
            <div className="w-24 h-1 bg-primary-600 mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Have a project in mind or want to discuss potential opportunities? Feel free to reach out!
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection animationType="fadeUp" className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Let's Connect</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-8">
                  I'm currently available for freelance work and full-time positions. 
                  Reach out to me with any inquiries or just to say hello!
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((contact, index) => (
                  <a 
                    key={index}
                    href={contact.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="text-primary-600 dark:text-primary-400">
                      {contact.icon}
                    </div>
                    <div>
                      <div className="font-medium text-gray-700 dark:text-gray-200">{contact.label}</div>
                      <div className="text-gray-500 dark:text-gray-400">{contact.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection animationType="fadeUp">
              <ContactForm />
            </AnimatedSection>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}