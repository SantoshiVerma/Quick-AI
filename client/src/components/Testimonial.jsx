import React from 'react';
import { assets } from '../assets/assets'; // adjust this path as per your project

const testimonials = [
  {
    name: 'John Doe',
    title: 'Marketing Director, TechCorp',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: '“ContentAI has revolutionized our content workflow. The quality of the articles is outstanding, and it saves us hours of work every week.”',
    rating: 4,
  },
  {
    name: 'Jane Smith',
    title: 'Content Creator, TechCorp',
    image: 'https://randomuser.me/api/portraits/women/45.jpg',
    text: '“ContentAI has made our content creation process effortless. The AI tools have helped us produce high-quality content faster than ever before.”',
    rating: 4,
  },
  {
    name: 'David Lee',
    title: 'Content Writer, TechCorp',
    image: 'https://randomuser.me/api/portraits/men/85.jpg',
    text: '“ContentAI has transformed our content creation process. The AI tools have helped us produce high-quality content faster than ever before.”',
    rating: 5,
  },
];

const Testimonial = () => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-3">Loved by Creators</h2>
        <p className="text-gray-500 text-lg mb-12">Don’t just take our word for it. Here’s what our users are saying.</p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="bg-gray-50 rounded-xl shadow-md p-6 text-left hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <img
                      key={i}
                      src={i < t.rating ? assets.star_icon : assets.star_dull_icon}
                      alt="star"
                      className="w-5 h-5"
                    />
                  ))}
              </div>

              <p className="text-gray-700 italic mb-6">{t.text}</p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
