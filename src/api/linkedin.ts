// LinkedIn API Integration
// This file handles LinkedIn OAuth token exchange

export interface LinkedInTokenResponse {
  access_token: string;
  expires_in: number;
  scope: string;
}

export interface LinkedInProfile {
  id: string;
  firstName: string;
  lastName: string;
  profilePicture?: string;
  headline?: string;
}

export interface LinkedInPost {
  id: string;
  text: string;
  created: string;
  author: string;
  numLikes: number;
  numComments: number;
  numShares: number;
}

// Exchange authorization code for access token
export const exchangeCodeForToken = async (
  code: string,
  clientId: string,
  clientSecret: string,
  redirectUri: string
): Promise<LinkedInTokenResponse> => {
  const tokenUrl = 'https://www.linkedin.com/oauth/v2/accessToken';
  
  const params = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: redirectUri,
  });

  const response = await fetch(tokenUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params,
  });

  if (!response.ok) {
    throw new Error(`LinkedIn token exchange failed: ${response.statusText}`);
  }

  return response.json();
};

// Get user profile information
export const getLinkedInProfile = async (accessToken: string): Promise<LinkedInProfile> => {
  const profileUrl = 'https://api.linkedin.com/v2/people/~';
  
  const response = await fetch(profileUrl, {
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'X-Restli-Protocol-Version': '2.0.0',
    },
  });

  if (!response.ok) {
    throw new Error(`LinkedIn profile fetch failed: ${response.statusText}`);
  }

  const data = await response.json();
  
  return {
    id: data.id,
    firstName: data.firstName?.localized?.en_US || '',
    lastName: data.lastName?.localized?.en_US || '',
    headline: data.headline?.localized?.en_US || '',
  };
};

// Get user's posts (Note: Limited access with personal profile)
export const getLinkedInPosts = async (accessToken: string): Promise<LinkedInPost[]> => {
  // Note: LinkedIn API has very limited access to personal posts
  // This would typically require LinkedIn Marketing Developer Platform
  // and access to business page posts, not personal profile posts
  
  try {
    // Try to get posts from LinkedIn API
    const postsUrl = 'https://api.linkedin.com/v2/shares';
    
    const response = await fetch(postsUrl, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'X-Restli-Protocol-Version': '2.0.0',
      },
    });

    if (!response.ok) {
      // If personal posts are not accessible, return empty array
      console.warn('LinkedIn posts not accessible with current permissions');
      return [];
    }

    const data = await response.json();
    
    // Transform LinkedIn API response to our interface
    return data.elements?.map((post: any) => ({
      id: post.id,
      text: post.text || '',
      created: post.created?.time || new Date().toISOString(),
      author: post.author || '',
      numLikes: post.numLikes || 0,
      numComments: post.numComments || 0,
      numShares: post.numShares || 0,
    })) || [];

  } catch (error) {
    console.warn('LinkedIn posts API not available:', error);
    return [];
  }
};

// Alternative: Get posts from LinkedIn Marketing Developer Platform
export const getLinkedInBusinessPosts = async (
  accessToken: string,
  organizationId: string
): Promise<LinkedInPost[]> => {
  try {
    const postsUrl = `https://api.linkedin.com/v2/organizationalEntityShareStatistics?q=organizationalEntity&organizationalEntity=${organizationId}`;
    
    const response = await fetch(postsUrl, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'X-Restli-Protocol-Version': '2.0.0',
      },
    });

    if (!response.ok) {
      throw new Error(`LinkedIn business posts fetch failed: ${response.statusText}`);
    }

    const data = await response.json();
    
    return data.elements?.map((post: any) => ({
      id: post.organizationalEntity,
      text: post.shareContent?.text || '',
      created: post.created?.time || new Date().toISOString(),
      author: post.author || '',
      numLikes: post.numLikes || 0,
      numComments: post.numComments || 0,
      numShares: post.numShares || 0,
    })) || [];

  } catch (error) {
    console.error('LinkedIn business posts API error:', error);
    return [];
  }
};

// LinkedIn API Configuration
export const LINKEDIN_SCOPES = [
  'r_liteprofile',        // Basic profile info
  'r_emailaddress',       // Email address
  'w_member_social',      // Post on behalf of user
  'r_organization_social', // Read organization posts
];

export const getLinkedInAuthUrl = (
  clientId: string,
  redirectUri: string,
  state: string = 'foobar'
): string => {
  const scope = LINKEDIN_SCOPES.join(' ');
  return `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&state=${state}&scope=${scope}`;
};

