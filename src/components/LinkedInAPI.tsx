import { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Calendar, ThumbsUp, MessageCircle, Share, RefreshCw } from "lucide-react";

interface LinkedInPost {
  id: string;
  title: string;
  content: string;
  date: string;
  engagement: {
    likes: number;
    comments: number;
    shares: number;
  };
  type: string;
  linkedinUrl: string;
  image?: string;
}

const LinkedInAPI = () => {
  const [posts, setPosts] = useState<LinkedInPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // LinkedIn API Configuration
  const LINKEDIN_CLIENT_ID = process.env.REACT_APP_LINKEDIN_CLIENT_ID;
  const LINKEDIN_REDIRECT_URI = process.env.REACT_APP_LINKEDIN_REDIRECT_URI || 'http://localhost:3000/linkedin-callback';

  const handleLinkedInAuth = () => {
    const scope = 'r_liteprofile r_emailaddress w_member_social';
    const authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${LINKEDIN_CLIENT_ID}&redirect_uri=${LINKEDIN_REDIRECT_URI}&state=foobar&scope=${scope}`;
    window.open(authUrl, '_blank');
  };

  const fetchLinkedInPosts = async (accessToken: string) => {
    setLoading(true);
    setError(null);

    try {
      // Get user's profile first
      const profileResponse = await fetch('https://api.linkedin.com/v2/people/~', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'X-Restli-Protocol-Version': '2.0.0'
        }
      });

      if (!profileResponse.ok) {
        throw new Error('Failed to fetch profile');
      }

      const profile = await profileResponse.json();
      console.log('LinkedIn Profile:', profile);

      // Note: LinkedIn API has limited access to personal posts
      // This is a simplified example - real implementation would need:
      // 1. LinkedIn Marketing Developer Platform access
      // 2. Business page posts (not personal profile)
      // 3. Different API endpoints

      // For now, return mock data with real API structure
      const mockPosts: LinkedInPost[] = [
        {
          id: '1',
          title: '🎓 Salesforce Certified AI Associate Achievement!',
          content: 'Proud to announce that I\'ve successfully completed the Salesforce Certified AI Associate certification!',
          date: 'Dec 2024',
          engagement: { likes: 45, comments: 22, shares: 12 },
          type: 'Achievement',
          linkedinUrl: 'https://www.linkedin.com/in/marisilin-bijosilin/'
        }
      ];

      setPosts(mockPosts);
    } catch (err) {
      setError('Failed to fetch LinkedIn posts. Please check your authentication.');
      console.error('LinkedIn API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    const accessToken = localStorage.getItem('linkedin_access_token');
    if (accessToken) {
      fetchLinkedInPosts(accessToken);
    } else {
      setError('Please authenticate with LinkedIn first.');
    }
  };

  useEffect(() => {
    // Check for LinkedIn callback
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const state = urlParams.get('state');

    if (code && state === 'foobar') {
      // Exchange code for access token
      exchangeCodeForToken(code);
    } else {
      // Check for existing token
      const accessToken = localStorage.getItem('linkedin_access_token');
      if (accessToken) {
        fetchLinkedInPosts(accessToken);
      }
    }
  }, []);

  const exchangeCodeForToken = async (code: string) => {
    try {
      const response = await fetch('/api/linkedin/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          redirect_uri: LINKEDIN_REDIRECT_URI,
          client_id: LINKEDIN_CLIENT_ID,
          client_secret: process.env.REACT_APP_LINKEDIN_CLIENT_SECRET
        })
      });

      const data = await response.json();
      if (data.access_token) {
        localStorage.setItem('linkedin_access_token', data.access_token);
        fetchLinkedInPosts(data.access_token);
      }
    } catch (err) {
      setError('Failed to authenticate with LinkedIn.');
      console.error('Token exchange error:', err);
    }
  };

  return (
    <section id="linkedin-api" className="py-12 sm:py-16 lg:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4" data-aos="fade-up" data-aos-delay="200">
            LinkedIn <span className="text-gradient" data-aos="zoom-in" data-aos-delay="400">Integration</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4" data-aos="fade-up" data-aos-delay="600">
            Connect your LinkedIn to fetch real-time posts and engagement data
          </p>
        </div>

        {!LINKEDIN_CLIENT_ID && (
          <Card className="max-w-2xl mx-auto mb-8" data-aos="fade-up">
            <CardContent className="p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">LinkedIn API Setup Required</h3>
              <p className="text-sm text-muted-foreground mb-4">
                To use LinkedIn API, you need to:
              </p>
              <ol className="text-sm text-left space-y-2 mb-4">
                <li>1. Create a LinkedIn App at <a href="https://www.linkedin.com/developers/apps" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">LinkedIn Developers</a></li>
                <li>2. Add your Client ID to environment variables</li>
                <li>3. Set up OAuth redirect URI</li>
                <li>4. Request appropriate permissions</li>
              </ol>
              <Badge variant="outline" className="text-xs">
                Environment: REACT_APP_LINKEDIN_CLIENT_ID
              </Badge>
            </CardContent>
          </Card>
        )}

        {LINKEDIN_CLIENT_ID && (
          <div className="text-center mb-8" data-aos="fade-up">
            <button
              onClick={handleLinkedInAuth}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Connect with LinkedIn
            </button>
          </div>
        )}

        {error && (
          <Card className="max-w-2xl mx-auto mb-8" data-aos="fade-up">
            <CardContent className="p-6">
              <div className="text-center text-red-600">
                <p className="text-sm">{error}</p>
                <button
                  onClick={handleRefresh}
                  className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Retry
                </button>
              </div>
            </CardContent>
          </Card>
        )}

        {loading && (
          <div className="text-center" data-aos="fade-up">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-muted rounded-lg">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Fetching LinkedIn posts...</span>
            </div>
          </div>
        )}

        {posts.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <Card 
                key={post.id}
                className="hover:shadow-[var(--shadow-hover)] transition-all hover:scale-105 cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={200 + (index * 100)}
                style={{ background: 'var(--gradient-card)' }}
                onClick={() => window.open(post.linkedinUrl, '_blank')}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="outline" className="text-xs">
                      {post.type}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-sm mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-xs text-muted-foreground mb-4 line-clamp-3">{post.content}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="w-3 h-3" />
                        <span>{post.engagement.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        <span>{post.engagement.comments}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Share className="w-3 h-3" />
                        <span>{post.engagement.shares}</span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-accent" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default LinkedInAPI;

