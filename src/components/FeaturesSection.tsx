import React from 'react';

interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

const features: FeatureItem[] = [
  {
    icon: '⚡',
    title: 'Fast UI',
    description: 'Smooth responsive design with premium mobile feel.',
  },
  {
    icon: '🌍',
    title: 'Auto Location',
    description: 'Detect your location and show instant weather.',
  },
  {
    icon: '🌙',
    title: 'Dark / Light',
    description: 'Switch themes with one tap beautifully.',
  },
  {
    icon: '📱',
    title: 'Real Device Feel',
    description: 'Designed like iOS and Android apps.',
  },
  {
    icon: '☁️',
    title: 'Live API',
    description: 'Powered by OpenWeather real-time system.',
  },
  {
    icon: '🎨',
    title: 'Motion Design',
    description: 'Scroll animations and floating effects.',
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="min-h-screen px-4 py-16 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-4xl font-black text-center mb-10 fade-up show tracking-tight">
          WHY THIS APP
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {features.map((item, index) => (
            <div
              key={index}
              className="glass p-6 fade-up show hover:-translate-y-1 transition-transform"
            >
              <h3 className="font-bold text-xl mb-2 flex items-center gap-2">
                <span>{item.icon}</span>
                <span>{item.title}</span>
              </h3>
              <p className="opacity-80 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
