
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';

const Blog = () => {
  const featuredPosts = [
    {
      title: 'What to Expect During a Diagnostic Test in Ajah',
      excerpt: 'A comprehensive guide to understanding diagnostic procedures and preparing for your tests at our Ajah facility.',
      category: 'Diagnostics',
      readTime: '5 min read',
      image: '🔬',
      slug: 'diagnostic-test-guide-ajah',
    },
    {
      title: 'Top 5 Signs You Should Visit a Clinic Near You',
      excerpt: 'Learn about the warning signs that indicate its time to seek medical attention and how to choose the right clinic.',
      category: 'Primary Care',
      readTime: '4 min read',
      image: '🩺',
      slug: 'signs-visit-clinic',
    },
    {
      title: 'Your First Health Checkup? Here\'s What to Know',
      excerpt: 'Everything you need to know about preparing for your first comprehensive health checkup and what to expect.',
      category: 'Preventive Care',
      readTime: '6 min read',
      image: '📋',
      slug: 'first-health-checkup-guide',
    },
  ];

  const recentPosts = [
    {
      title: 'Managing Diabetes: A Complete Guide for Nigerian Patients',
      excerpt: 'Essential tips for managing diabetes effectively with local food options and lifestyle adjustments.',
      category: 'Chronic Care',
      readTime: '8 min read',
      slug: 'managing-diabetes-guide',
    },
    {
      title: 'Women\'s Health After 40: What You Need to Know',
      excerpt: 'Important health considerations for women entering their 40s and beyond.',
      category: 'Women\'s Health',
      readTime: '7 min read',
      slug: 'womens-health-after-40',
    },
    {
      title: 'Home Healthcare: When to Consider This Option',
      excerpt: 'Understanding when home healthcare services are the right choice for you or your loved ones.',
      category: 'Home Care',
      readTime: '5 min read',
      slug: 'home-healthcare-guide',
    },
    {
      title: 'Emergency Preparedness: Building Your First Aid Kit',
      excerpt: 'Essential items every household should have for medical emergencies.',
      category: 'Emergency Care',
      readTime: '4 min read',
      slug: 'first-aid-kit-guide',
    },
    {
      title: 'Mental Health Matters: Breaking the Stigma in Nigeria',
      excerpt: 'Addressing mental health awareness and available support systems in our community.',
      category: 'Mental Health',
      readTime: '6 min read',
      slug: 'mental-health-awareness',
    },
    {
      title: 'Vaccination Schedule: Keeping Your Family Protected',
      excerpt: 'Complete guide to essential vaccinations for children and adults.',
      category: 'Preventive Care',
      readTime: '5 min read',
      slug: 'vaccination-schedule-guide',
    },
  ];

  const categories = [
    'All Posts',
    'Primary Care',
    'Women\'s Health',
    'Diagnostics',
    'Chronic Care',
    'Preventive Care',
    'Mental Health',
    'Emergency Care',
    'Home Care',
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Health <span className="text-hexacare-blue">Insights</span> & Tips
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with expert health advice, medical insights, and wellness tips 
            from our healthcare professionals.
          </p>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Articles</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {featuredPosts.map((post, index) => (
              <Link key={post.slug} to={`/blog/${post.slug}`}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-hexacare-blue to-hexacare-purple p-8 text-center">
                      <div className="text-4xl text-white mb-2">{post.image}</div>
                      <span className="text-white/80 text-sm">{post.category}</span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-hexacare-blue transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-4">{post.excerpt}</p>
                      <span className="text-sm text-hexacare-purple">{post.readTime}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === 'All Posts'
                    ? 'bg-hexacare-blue text-white'
                    : 'bg-white text-gray-600 hover:bg-hexacare-blue hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Recent Posts</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post, index) => (
              <Link key={post.slug} to={`/blog/${post.slug}`}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                  <CardContent className="p-6">
                    <div className="mb-3">
                      <span className="text-xs font-semibold text-hexacare-purple bg-purple-50 px-2 py-1 rounded">
                        {post.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-hexacare-blue transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm">{post.excerpt}</p>
                    <span className="text-sm text-hexacare-blue">{post.readTime}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-br from-hexacare-blue to-hexacare-purple text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 opacity-90">
            Subscribe to our newsletter for the latest health tips and medical insights.
          </p>
          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <button className="bg-white text-hexacare-blue px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
