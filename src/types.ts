export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'security-basics' | 'privacy' | 'scam-alerts' | 'payment-security' | 'device-protection' | 'family-safety' | 'casino-safety';
  author: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export interface SecurityTool {
  id: string;
  name: string;
  description: string;
  category: 'vpn' | 'password-manager' | 'antivirus' | 'email' | 'casino-verify';
  rating: number;
  affiliateUrl: string;
  features: string[];
  logo: string;
}

export interface ScamAlert {
  id: string;
  title: string;
  description: string;
  date: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'resolved';
}
