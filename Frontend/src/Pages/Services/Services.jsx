import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Database, 
  Smartphone, 
  Users, 
  Code, 
  Cloud, 
  Layers, 
  Activity, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

const Services = () => {
  const servicesList = [
    {
      icon: <Brain className="h-6 w-6 text-teal-500" />,
      title: 'Generative AI Integration',
      description: 'Deploy customized LLMs, automated agents, and intelligent workflow systems tailored to your proprietary datasets.',
      tech: ['OpenAI API', 'LangChain', 'LlamaIndex', 'Python'],
      bgGradient: 'from-teal-500/10 to-teal-600/5'
    },
    {
      icon: <Database className="h-6 w-6 text-indigo-500" />,
      title: 'Dynamics 365 ERP',
      description: 'Implement, customize, and maintain robust enterprise resources planning platforms to streamline core operations.',
      tech: ['D365 F&O', 'Business Central', 'Power Automate'],
      bgGradient: 'from-indigo-500/10 to-indigo-600/5'
    },
    {
      icon: <Smartphone className="h-6 w-6 text-blue-500" />,
      title: 'Mobile App Development',
      description: 'Engineered native and cross-platform mobile apps for iOS and Android, focusing on performance and visual excellence.',
      tech: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
      bgGradient: 'from-blue-500/10 to-blue-600/5'
    },
    {
      icon: <Users className="h-6 w-6 text-purple-500" />,
      title: 'Staff Augmentation',
      description: 'Embed elite, pre-vetted senior software engineers directly into your current agile scrum teams.',
      tech: ['Dedicated Teams', 'Agile Scale', 'Technical Vetting'],
      bgGradient: 'from-purple-500/10 to-purple-600/5'
    },
    {
      icon: <Code className="h-6 w-6 text-sky-500" />,
      title: 'Custom Software Development',
      description: 'Build enterprise platforms, high-performance web applications, and robust middleware customized for your needs.',
      tech: ['Node.js', 'React', 'Go', 'PostgreSQL'],
      bgGradient: 'from-sky-500/10 to-sky-600/5'
    },
    {
      icon: <Cloud className="h-6 w-6 text-cyan-500" />,
      title: 'Cloud & DevOps Engineering',
      description: 'Configure auto-scaling multi-region infrastructure, infrastructure-as-code, and continuous integration pipelines.',
      tech: ['AWS', 'GCP', 'Terraform', 'Kubernetes'],
      bgGradient: 'from-cyan-500/10 to-cyan-600/5'
    },
    {
      icon: <Layers className="h-6 w-6 text-rose-500" />,
      title: 'UI/UX Product Design',
      description: 'Pixel-perfect wireframes, interactive prototyping, and brand style systems aligned with conversion goals.',
      tech: ['Figma', 'Prototyping', 'User Research'],
      bgGradient: 'from-rose-500/10 to-rose-600/5'
    },
    {
      icon: <Activity className="h-6 w-6 text-emerald-500" />,
      title: 'SaaS Platform Solutions',
      description: 'Design multi-tenant architectures, billing integrations, metrics dashboards, and user role provisioning.',
      tech: ['Stripe API', 'Auth0', 'Serverless', 'GraphQL'],
      bgGradient: 'from-emerald-500/10 to-emerald-600/5'
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-transparent font-sans text-gray-900 relative z-10">
      
      {/* Services Hero Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
        <div className="animate-fadeInSlide max-w-3xl">
          <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-teal-500" /> WHAT WE DELIVER
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mt-2 sm:text-5xl leading-[1.1] tracking-tight">
            Our Enterprise Engineering Capabilities
          </h1>
          <p className="text-lg text-gray-500 mt-6 leading-relaxed">
            We build secure, robust, and visually stunning digital products. Explore our core services designed to help digital-forward organizations scale efficiently.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-150 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:border-teal-150 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                {/* Icon wrapper */}
                <div className={`p-3 bg-gradient-to-br ${service.bgGradient} rounded-2xl w-fit mb-6 border border-gray-100 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>

                {/* Service Info */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Technologies and CTA */}
              <div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100 mb-6">
                  {service.tech.map((t, idx) => (
                    <span 
                      key={idx} 
                      className="text-[11px] font-semibold text-gray-500 bg-slate-50 border border-gray-100 px-2 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                
                <Link 
                  to="/contact" 
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 group-hover:text-teal-700 hover:underline cursor-pointer"
                >
                  Discuss Project <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Services;
