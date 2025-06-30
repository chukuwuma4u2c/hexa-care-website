
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, Clock, User, Heart, Share2 } from 'lucide-react';

const BlogPost = () => {
  const { slug } = useParams();

  const blogPosts = {
    'diagnostic-test-guide-ajah': {
      title: 'What to Expect During a Diagnostic Test in Ajah',
      content: `
        <h2>Understanding Diagnostic Tests</h2>
        <p>Diagnostic tests are medical procedures that help doctors identify diseases, conditions, or monitor your health. At Hexacare Health, we offer comprehensive diagnostic services including digital X-rays, ultrasound scans, ECG, and laboratory tests.</p>
        
        <h3>Before Your Test</h3>
        <p>Preparation varies depending on the type of test. For blood tests, you may need to fast for 8-12 hours. For imaging tests like ultrasounds, you might need to drink water or avoid eating.</p>
        
        <h3>During Your Visit</h3>
        <p>Our experienced technicians will guide you through each step. Most diagnostic tests are painless and take between 15-30 minutes. We ensure your comfort throughout the process.</p>
        
        <h3>After Your Test</h3>
        <p>Results are typically available within 24-48 hours. Our doctors will explain your results and discuss any necessary follow-up care.</p>
      `,
      category: 'Diagnostics',
      readTime: '5 min read',
      publishDate: '2024-01-15',
      author: 'Dr. Adebayo Ogundimu',
      image: '🔬'
    },
    'signs-visit-clinic': {
      title: 'Top 5 Signs You Should Visit a Clinic Near You',
      content: `
        <h2>When to Seek Medical Attention</h2>
        <p>Knowing when to visit a clinic can be crucial for your health. Here are the top signs that indicate you should seek medical care promptly.</p>
        
        <h3>1. Persistent Fever</h3>
        <p>A fever above 38°C (100.4°F) that lasts more than 3 days should be evaluated by a healthcare professional, especially if accompanied by other symptoms.</p>
        
        <h3>2. Chest Pain or Difficulty Breathing</h3>
        <p>Any chest pain or shortness of breath requires immediate medical attention. These could be signs of serious conditions affecting your heart or lungs.</p>
        
        <h3>3. Severe Headaches</h3>
        <p>Sudden, severe headaches that are different from your usual headaches should be evaluated, especially if accompanied by vision changes or neck stiffness.</p>
        
        <h3>4. Persistent Digestive Issues</h3>
        <p>Ongoing stomach pain, nausea, vomiting, or changes in bowel habits lasting more than a few days warrant medical evaluation.</p>
        
        <h3>5. Unexplained Weight Loss</h3>
        <p>Losing weight without trying, especially if it's significant, should be investigated by a healthcare provider.</p>
      `,
      category: 'Primary Care',
      readTime: '4 min read',
      publishDate: '2024-01-10',
      author: 'Dr. Funmi Adebayo',
      image: '🩺'
    },
    'first-health-checkup-guide': {
      title: 'Your First Health Checkup? Here\'s What to Know',
      content: `
        <h2>Preparing for Your First Health Checkup</h2>
        <p>Regular health checkups are essential for maintaining good health and catching potential issues early. Here's what to expect during your first visit to Hexacare Health.</p>
        
        <h3>What to Bring</h3>
        <ul>
          <li>Valid identification</li>
          <li>Insurance information</li>
          <li>List of current medications</li>
          <li>Previous medical records</li>
          <li>Family medical history</li>
        </ul>
        
        <h3>What to Expect</h3>
        <p>Your checkup will include vital signs measurement, physical examination, discussion of your medical history, and any necessary tests based on your age and risk factors.</p>
        
        <h3>Common Tests During Checkups</h3>
        <p>Depending on your age and health status, you may have blood pressure checks, cholesterol screening, diabetes screening, and other preventive tests.</p>
        
        <h3>Follow-up Care</h3>
        <p>After your checkup, our doctors will discuss any findings and recommend appropriate follow-up care or lifestyle changes to maintain your health.</p>
      `,
      category: 'Preventive Care',
      readTime: '6 min read',
      publishDate: '2024-01-05',
      author: 'Dr. Kehinde Okafor',
      image: '📋'
    }
  };

  const post = blogPosts[slug as keyof typeof blogPosts];

  if (!post) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link to="/blog">
            <Button className="bg-hexacare-blue hover:bg-hexacare-blue/90">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-12 border-b">
        <div className="container mx-auto px-4">
          <Link to="/blog" className="inline-flex items-center text-hexacare-blue hover:text-hexacare-blue/80 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
          
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{post.image}</div>
              <span className="inline-block bg-hexacare-blue/10 text-hexacare-blue px-3 py-1 rounded-full text-sm font-medium mb-4">
                {post.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                {post.title}
              </h1>
              
              <div className="flex items-center justify-center gap-6 text-gray-600 text-sm">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(post.publishDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-8">
              {/* Main Content */}
              <div className="flex-1">
                <Card className="bg-white">
                  <CardContent className="p-8">
                    <div 
                      className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:font-bold prose-p:text-gray-700 prose-p:leading-relaxed prose-li:text-gray-700"
                      dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                    
                    {/* Call to Action */}
                    <div className="mt-12 p-6 bg-gradient-to-r from-hexacare-blue to-hexacare-purple rounded-lg text-white text-center">
                      <h3 className="text-xl font-bold mb-2">Need Medical Attention?</h3>
                      <p className="mb-4">Our experienced doctors are here to help you with any health concerns.</p>
                      <Link to="/book-appointment">
                        <Button className="bg-white text-hexacare-blue hover:bg-gray-100">
                          Book an Appointment
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="w-80 hidden lg:block">
                <div className="sticky top-24 space-y-6">
                  {/* Quick Actions */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
                      <div className="space-y-3">
                        <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                          <Heart className="w-5 h-5 text-red-500" />
                          <span className="text-sm">Save Article</span>
                        </button>
                        <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                          <Share2 className="w-5 h-5 text-hexacare-blue" />
                          <span className="text-sm">Share Article</span>
                        </button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Contact Info */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-gray-900 mb-4">Need Help?</h3>
                      <div className="space-y-3 text-sm">
                        <div>
                          <p className="font-medium text-gray-900">Emergency</p>
                          <p className="text-hexacare-blue">08185555501</p>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">Location</p>
                          <p className="text-gray-600">KC Bus Stop, Badore Road</p>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">Hours</p>
                          <p className="text-gray-600">24/7 Service</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
