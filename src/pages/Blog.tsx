
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, ArrowRight, Search, Filter } from 'lucide-react';

const Blog = () => {
  const featuredPosts = [
    {
      title: 'What to Expect During a Diagnostic Test in Ajah',
      excerpt: 'A comprehensive guide to understanding diagnostic procedures and preparing for your tests at our Ajah facility.',
      category: 'Diagnostics',
      readTime: '5 min read',
      image: '🔬',
      slug: 'diagnostic-test-guide-ajah',
      publishDate: '2024-01-15',
      author: 'Dr. Adebayo Ogundimu'
    },
    {
      title: 'Top 5 Signs You Should Visit a Clinic Near You',
      excerpt: 'Learn about the warning signs that indicate its time to seek medical attention and how to choose the right clinic.',
      category: 'Primary Care',
      readTime: '4 min read',
      image: '🩺',
      slug: 'signs-visit-clinic',
      publishDate: '2024-01-10',
      author: 'Dr. Funmi Adebayo'
    },
    {
      title: 'Your First Health Checkup? Here\'s What to Know',
      excerpt: 'Everything you need to know about preparing for your first comprehensive health checkup and what to expect.',
      category: 'Preventive Care',
      readTime: '6 min read',
      image: '📋',
      slug: 'first-health-checkup-guide',
      publishDate: '2024-01-05',
      author: 'Dr. Kehinde Okafor'
    },
  ];

  const recentPosts = [
    {
      title: 'Managing Diabetes: A Complete Guide for Nigerian Patients',
      excerpt: 'Essential tips for managing diabetes effectively with local food options and lifestyle adjustments.',
      category: 'Chronic Care',
      readTime: '8 min read',
      slug: 'managing-diabetes-guide',
      publishDate: '2024-01-20'
    },
    {
      title: 'Women\'s Health After 40: What You Need to Know',
      excerpt: 'Important health considerations for women entering their 40s and beyond.',
      category: 'Women\'s Health',
      readTime: '7 min read',
      slug: 'womens-health-after-40',
      publishDate: '2024-01-18'
    },
    {
      title: 'Home Healthcare: When to Consider This Option',
      excerpt: 'Understanding when home healthcare services are the right choice for you or your loved ones.',
      category: 'Home Care',
      readTime: '5 min read',
      slug: 'home-healthcare-guide',
      publishDate: '2024-01-16'
    },
    {
      title: 'Emergency Preparedness: Building Your First Aid Kit',
      excerpt: 'Essential items every household should have for medical emergencies.',
      category: 'Emergency Care',
      readTime: '4 min read',
      slug: 'first-aid-kit-guide',
      publishDate: '2024-01-14'
    },
    {
      title: 'Mental Health Matters: Breaking the Stigma in Nigeria',
      excerpt: 'Addressing mental health awareness and available support systems in our community.',
      category: 'Mental Health',
      readTime: '6 min read',
      slug: 'mental-health-awareness',
      publishDate: '2024-01-12'
    },
    {
      title: 'Vaccination Schedule: Keeping Your Family Protected',
      excerpt: 'Complete guide to essential vaccinations for children and adults.',
      category: 'Preventive Care',
      readTime: '5 min read',
      slug: 'vaccination-schedule-guide',
      publishDate: '2024-01-08'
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
    <div className="pt-16 bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Health <span className="text-hexacare-blue">Insights</span> & Expert Advice
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Stay informed with evidence-based health information and medical insights 
            from our healthcare professionals at Hexacare Health.
          </p>
          
          {/* Search and Filter */}
          <div className="max-w-2xl mx-auto flex gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search health topics..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hexacare-blue focus:border-transparent"
              />
            </div>
            <Button variant="outline" className="px-6 py-3 border-gray-300">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Featured Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {featuredPosts.map((post, index) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
                <Card className="h-full hover:shadow-xl transition-all duration-300 bg-white border-0 overflow-hidden">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-hexacare-blue to-hexacare-purple p-8 text-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/10"></div>
                      <div className="relative z-10">
                        <div className="text-5xl text-white mb-3">{post.image}</div>
                        <span className="text-white/90 text-sm font-medium px-3 py-1 bg-white/20 rounded-full">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-hexacare-blue transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-hexacare-blue group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  category === 'All Posts'
                    ? 'bg-hexacare-blue text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-hexacare-blue hover:text-white'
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
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Latest Health Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post, index) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
                <Card className="h-full hover:shadow-xl transition-all duration-300 bg-white border-0">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <span className="text-xs font-semibold text-hexacare-blue bg-blue-50 px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-hexacare-blue transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-hexacare-blue group-hover:translate-x-1 transition-transform" />
                    </div>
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
          <h2 className="text-3xl font-bold mb-4">Stay Informed About Your Health</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Subscribe to our newsletter and receive expert health tips, medical insights, and wellness advice directly in your inbox.
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button className="bg-white text-hexacare-blue px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </Button>
          </div>
          <p className="text-sm opacity-75 mt-4">
            No spam, just valuable health information. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Blog;
