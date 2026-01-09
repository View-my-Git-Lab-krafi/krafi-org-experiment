// Content Organization and Super-Category Management
// Dynamically generates Super Categories from actual directory structure
// Uses JSON configuration for static settings with dynamic content analysis

// Load super-category configuration from JSON file
import superCategoryConfig from '../pages/_super-category-settings.json';

export interface SuperCategory {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  tags: string[];
  subcategories: string[];
}

export interface SuperCategoryConfig {
  displayName: string;
  description: string;
  emoji: string;
  icon: string;
  backgroundImage: string;
  fallbackDescription: string;
  fallbackTags: string[];
  fallbackSubcategories: string[];
}

export interface PostMetadata {
  slug: string;
  title: string;
  superCategory: string;
  subcategory: string;
  priority: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedReadTime: number;
}

// Intelligent Emoji System
interface EmojiCategory {
  emoji: string;
  keywords: string[];
}

// Load emoji mappings from JSON file
const emojiMappings: Record<string, EmojiCategory> = {
  "ai": { emoji: "🤖", keywords: ["ai", "artificial intelligence", "machine learning", "ml", "neural", "deep learning", "gpt", "llm", "openai", "chatgpt", "claude", "gemini", "copilot", "anthropic"] },
  "programming": { emoji: "💻", keywords: ["programming", "coding", "development", "software", "code", "development", "program", "dev"] },
  "web": { emoji: "🌐", keywords: ["web", "website", "frontend", "backend", "fullstack", "javascript", "typescript", "react", "vue", "angular", "html", "css", "node", "express", "next", "nuxt"] },
  "blockchain": { emoji: "⛓️", keywords: ["blockchain", "crypto", "bitcoin", "ethereum", "defi", "nft", "smart contract", "solidity", "web3", "metamask"] },
  "gaming": { emoji: "🎮", keywords: ["gaming", "game development", "unity", "unreal", "godot", "game", "video game", "esports", "steam", "twitch"] },
  "automation": { emoji: "⚙️", keywords: ["automation", "automated", "bot", "workflow", "pipeline", "ci", "cd", "devops", "jenkins", "github actions"] },
  "data_apis": { emoji: "📊", keywords: ["data", "api", "apis", "database", "sql", "nosql", "mongodb", "postgresql", "mysql", "redis", "analytics", "big data", "rest", "graphql"] },
  "system_admin": { emoji: "🛠️", keywords: ["system", "linux", "windows", "server", "admin", "devops", "infrastructure", "cloud", "aws", "azure", "gcp", "docker", "kubernetes", "sysadmin"] },
  "open_source": { emoji: "🌟", keywords: ["open source", "github", "git", "contribution", "collaborative", "community", "contributing", "fork", "pull request", "issue"] },
  "debugging": { emoji: "🐛", keywords: ["debug", "debugging", "bug", "troubleshooting", "fix", "error", "problem solving"] },
  "tutorial": { emoji: "📚", keywords: ["tutorial", "guide", "how to", "step by step", "learn", "learning", "teaching"] },
  "review": { emoji: "⭐", keywords: ["review", "reviewing", "evaluation", "assessment", "analysis"] },
  "news": { emoji: "📰", keywords: ["news", "update", "latest", "announcement", "release", "version"] },
  "tips": { emoji: "💡", keywords: ["tips", "tricks", "hacks", "shortcuts", "best practices", "pro tips"] },
  "tools": { emoji: "🔧", keywords: ["tool", "tools", "software", "utility", "application", "app", "editor", "ide"] },
  "security": { emoji: "🔒", keywords: ["security", "cybersecurity", "encryption", "password", "vulnerability", "authentication", "authorization", "ssl", "tls"] },
  "performance": { emoji: "⚡", keywords: ["performance", "optimization", "speed", "efficiency", "fast", "optimize", "improve"] },
  "mobile": { emoji: "📱", keywords: ["mobile", "android", "ios", "swift", "kotlin", "react native", "flutter", "app development"] },
  "database": { emoji: "🗄️", keywords: ["database", "sql", "nosql", "mongodb", "postgresql", "mysql", "redis", "sqlite", "orm", "query"] },
  "cloud": { emoji: "☁️", keywords: ["cloud", "aws", "azure", "gcp", "google cloud", "amazon web services", "microsoft azure", "serverless"] },
  "deployment": { emoji: "🚀", keywords: ["deploy", "deployment", "production", "release", "publish", "launch", "hosting"] },
  "testing": { emoji: "🧪", keywords: ["test", "testing", "unit test", "integration test", "jest", "cypress", "testing framework"] },
  "documentation": { emoji: "📖", keywords: ["documentation", "docs", "readme", "manual", "guide", "specification"] },
  "design": { emoji: "🎨", keywords: ["design", "ui", "ux", "interface", "prototype", "figma", "sketch", "adobe", "photoshop"] },
  "algorithm": { emoji: "🧮", keywords: ["algorithm", "data structure", "complexity", "big o", "sorting", "searching", "graph", "tree"] },
  "framework": { emoji: "🏗️", keywords: ["framework", "library", "module", "package", "dependency", "npm", "yarn", "maven"] },
  "version_control": { emoji: "📋", keywords: ["version control", "git", "svn", "mercurial", "branch", "merge", "commit", "tag"] },
  "collaboration": { emoji: "🤝", keywords: ["collaboration", "team", "workflow", "project management", "agile", "scrum", "kanban"] },
  "career": { emoji: "💼", keywords: ["career", "job", "interview", "resume", "salary", "promotion", "networking", "industry"] },
  "learning": { emoji: "🎓", keywords: ["learning", "education", "course", "certification", "skill", "training", "workshop", "conference"] },
  "productivity": { emoji: "📈", keywords: ["productivity", "efficiency", "time management", "workflow", "automation", "tools"] },
  "mentoring": { emoji: "👨‍🏫", keywords: ["mentoring", "mentor", "teaching", "coaching", "guidance", "help", "support"] },
  "research": { emoji: "🔬", keywords: ["research", "study", "investigation", "paper", "experiment", "analysis", "findings"] },
  "innovation": { emoji: "💡", keywords: ["innovation", "invention", "creative", "new", "breakthrough", "disruption", "technology"] },
  "networking": { emoji: "🌐", keywords: ["network", "networking", "communication", "protocol", "http", "tcp", "udp", "websocket"] },
  "multimedia": { emoji: "🎬", keywords: ["multimedia", "video", "audio", "image", "graphics", "animation", "rendering", "media"] },
  "accessibility": { emoji: "♿", keywords: ["accessibility", "a11y", "inclusive", "disability", "wcag", "screen reader", "keyboard navigation"] },
  "monitoring": { emoji: "📊", keywords: ["monitoring", "metrics", "logging", "analytics", "dashboard", "alert", "observability"] },
  "infrastructure": { emoji: "🏗️", keywords: ["infrastructure", "architecture", "system design", "scalability", "load balancing", "microservices"] }
};

// Dynamic Super-Category Generation from Directory Structure
// Automatically scans /src/pages/blog/ and treats subdirectories as Super Categories

// Color palette for categories (will cycle through if more categories than colors)
const CATEGORY_COLORS = [
  '#3B82F6', // blue
  '#10B981', // emerald
  '#8B5CF6', // violet
  '#F59E0B', // amber
  '#EF4444', // red
  '#06B6D4', // cyan
  '#6B7280', // gray
  '#F97316', // orange
  '#84CC16', // lime
  '#EC4899', // pink
  '#14B8A6', // teal
  '#6366F1', // indigo
];

// Super Categories definition with both tags and subcategories
// This is now dynamically generated from the actual directory structure in src/content/

/**
 * Extract base category from compound terms like "ai programming" -> "ai"
 * This function intelligently identifies the main category from multi-word phrases
 */
function extractBaseCategory(text: string): string[] {
  const normalizedText = text.toLowerCase().trim();
  const words = normalizedText.split(/[\s\-_]+/);
  const matchedCategories: string[] = [];

  // First pass: check for exact keyword matches
  Object.entries(emojiMappings).forEach(([category, data]) => {
    const categoryKeywords = data.keywords.map(k => k.toLowerCase());
    
    // Check if any keyword appears in the text
    for (const keyword of categoryKeywords) {
      if (normalizedText.includes(keyword)) {
        matchedCategories.push(category);
        break; // Only add category once
      }
    }
  });

  // Second pass: if no matches found, try word-level matching
  if (matchedCategories.length === 0) {
    words.forEach(word => {
      Object.entries(emojiMappings).forEach(([category, _data]) => {
        if (category.toLowerCase() === word) {
          matchedCategories.push(category);
        }
      });
    });
  }

  return [...new Set(matchedCategories)]; // Remove duplicates
}

/**
 * Get the best emoji for given content based on intelligent matching
 * Handles compound terms and case-insensitive matching
 */
export function getSmartEmoji(content: string, title?: string): string {
  const searchText = `${content} ${title || ''}`.toLowerCase();
  const matchedCategories = extractBaseCategory(searchText);
  
  // Priority order for categories when multiple matches exist
  // More specific categories have higher priority than general ones
  const priorityOrder = [
    'ai', 'web', 'blockchain', 'gaming', 'system_admin', 'data_apis', 
    'automation', 'security', 'testing', 'mobile', 'cloud', 'database',
    'debugging', 'performance', 'career', 'learning', 'mentoring', 'research',
    'programming', 'tutorial', 'tips', 'tools', 'documentation', 'design',
    'algorithm', 'framework', 'version_control', 'collaboration', 'productivity',
    'innovation', 'networking', 'multimedia', 'accessibility', 'monitoring', 'infrastructure'
  ];
  
  // Return the emoji for the highest priority matched category
  for (const priorityCategory of priorityOrder) {
    if (matchedCategories.includes(priorityCategory)) {
      return emojiMappings[priorityCategory].emoji;
    }
  }
  
  // If no specific match, return a general emoji based on content type
  if (searchText.includes('tutorial') || searchText.includes('guide') || searchText.includes('learn')) {
    return emojiMappings.tutorial.emoji;
  }
  if (searchText.includes('news') || searchText.includes('update') || searchText.includes('release')) {
    return emojiMappings.news.emoji;
  }
  if (searchText.includes('tip') || searchText.includes('trick') || searchText.includes('hack')) {
    return emojiMappings.tips.emoji;
  }
  
  // Default fallback
  return '📝';
}

/**
 * Get all emojis that match a given text
 */
export function getMatchingEmojis(content: string, title?: string): string[] {
  const searchText = `${content} ${title || ''}`.toLowerCase();
  const matchedCategories = extractBaseCategory(searchText);
  
  return matchedCategories.map(category => emojiMappings[category].emoji);
}

// Generate a readable name from directory name
function generateCategoryName(dirName: string): string {
  // Convert snake_case or kebab-case to Title Case
  return dirName
    .split(/[-_]/g)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Dynamic description generation based on actual post content
function generateCategoryDescription(dirName: string): string {
  const blogFiles = import.meta.glob('/src/pages/blog/**/*.md', { 
    eager: true,
    query: '?raw',
    import: 'default'
  });

  // Collect all posts in this category
  const categoryPosts: any[] = [];
  
  Object.entries(blogFiles).forEach(([filepath, content]) => {
    const pathParts = filepath.split('/');
    if (pathParts.length >= 5 && pathParts[2] === 'pages' && pathParts[3] === 'blog') {
      const postCategory = pathParts[4];
      if (postCategory === dirName && typeof content === 'string') {
        // Extract frontmatter
        const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        if (frontmatterMatch) {
          try {
            // Simple YAML parsing for frontmatter
            const frontmatterText = frontmatterMatch[1];
            const frontmatter: any = {};
            
            frontmatterText.split('\n').forEach((line: string) => {
              const colonIndex = line.indexOf(':');
              if (colonIndex > 0) {
                const key = line.substring(0, colonIndex).trim();
                let value: string | string[] = line.substring(colonIndex + 1).trim();
                
                // Handle array values (tags)
                if (value.startsWith('[') && value.endsWith(']')) {
                  try {
                    value = JSON.parse(value.replace(/'/g, '"'));
                  } catch {
                    value = (value as string).slice(1, -1).split(',').map((v: string) => v.trim().replace(/['"]/g, ''));
                  }
                }
                
                frontmatter[key] = value;
              }
            });
            
            if (frontmatter.title && frontmatter.description) {
              categoryPosts.push({
                title: frontmatter.title,
                description: frontmatter.description,
                tags: frontmatter.tags || [],
                content: content
              });
            }
          } catch (error) {
            console.warn(`Failed to parse frontmatter for ${filepath}:`, error);
          }
        }
      }
    }
  });

  if (categoryPosts.length === 0) {
    return `Tutorials and guides related to ${generateCategoryName(dirName).toLowerCase()}`;
  }

  // Generate intelligent description based on actual content
  // Note: Variables declared for future enhancement - currently using static descriptions
  // const allTags = categoryPosts.flatMap(post => post.tags || []);
  // const allTitles = categoryPosts.map(post => post.title);
  // const allDescriptions = categoryPosts.map(post => post.description);

  const postCount = categoryPosts.length;

  // Generate description based on actual content
  const categoryName = generateCategoryName(dirName);
  
  if (dirName === 'web') {
    return `Master web development with ${postCount} comprehensive tutorials covering frontend frameworks, backend APIs, real-time applications, and modern web technologies. Build interactive websites and web applications from scratch.`;
  } else if (dirName === 'ai_ml') {
    return `Explore artificial intelligence and machine learning through ${postCount} hands-on tutorials. Learn to build AI chatbots, fine-tune models, and integrate machine learning into your applications with practical examples.`;
  } else if (dirName === 'automation') {
    return `Boost your productivity with ${postCount} automation tutorials. Learn to create terminal tools, desktop automation, AI integration scripts, and streamline your workflow with powerful automation solutions.`;
  } else if (dirName === 'devops') {
    return `Master modern deployment and infrastructure with ${postCount} DevOps tutorials. Covering containerization, cloud services, CI/CD pipelines, and scalable architecture patterns for production applications.`;
  } else if (dirName === 'gaming') {
    return `Create engaging games and interactive applications with ${postCount} game development tutorials. Build everything from rhythm games to interactive web experiences using modern game development frameworks.`;
  } else if (dirName === 'data_apis') {
    return `Design robust data solutions with ${postCount} API and database tutorials. Learn RESTful APIs, GraphQL, database design, web scraping, and modern data management techniques.`;
  } else if (dirName === 'system_admin') {
    return `Enhance your system administration skills with ${postCount} advanced tutorials. Covering version control, TypeScript advanced patterns, Git workflows, and essential programming concepts.`;
  } else if (dirName === 'blockchain') {
    return `Dive into blockchain technology with ${postCount} comprehensive tutorials. Learn smart contract development, Ethereum programming, and building decentralized applications on modern blockchain platforms.`;
  }

  // Generic description for unknown categories
  return `Discover ${postCount} practical tutorials and guides in ${categoryName.toLowerCase()}. Learn through hands-on examples and real-world projects designed to build your expertise progressively.`;
}

// Extract common keywords from titles, descriptions, and tags
// Function reserved for future enhancement - currently unused but kept for potential features
/*
function _extractCommonKeywords(tags: string[], titles: string[], descriptions: string[]): string[] {
  const allText = [...tags, ...titles, ...descriptions].join(' ').toLowerCase();
  const words = allText.match(/\b\w{3,}\b/g) || [];
  
  // Count word frequency
  const wordCount: Record<string, number> = {};
  words.forEach(word => {
    wordCount[word] = (wordCount[word] || 0) + 1;
  });
  
  // Return most common meaningful words
  return Object.entries(wordCount)
    .filter(([word, count]) => count >= 2 && !['the', 'and', 'for', 'with', 'this', 'that', 'from', 'your', 'you', 'can', 'will', 'are', 'is', 'was', 'were', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'what', 'when', 'where', 'which', 'how', 'why'].includes(word))
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10)
    .map(([word]) => word);
}
*/

// Dynamic tag generation based on actual post content with JSON fallbacks
function generateCategoryTags(dirName: string): string[] {
  const config = superCategoryConfig.superCategories[dirName as keyof typeof superCategoryConfig.superCategories];
  
  // First try to get dynamic tags from actual posts
  const blogFiles = import.meta.glob('/src/pages/blog/**/*.md', { 
    eager: true,
    query: '?raw',
    import: 'default'
  });

  const categoryTags: string[] = [];
  
  Object.entries(blogFiles).forEach(([filepath, content]) => {
    const pathParts = filepath.split('/');
    if (pathParts.length >= 5 && pathParts[2] === 'pages' && pathParts[3] === 'blog') {
      const postCategory = pathParts[4];
      if (postCategory === dirName && typeof content === 'string') {
        const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        if (frontmatterMatch) {
          try {
            const frontmatterText = frontmatterMatch[1];
            const tagsLine = frontmatterText.split('\n').find(line => line.trim().startsWith('tags:'));
            if (tagsLine) {
              const colonIndex = tagsLine.indexOf(':');
              let tagsValue = tagsLine.substring(colonIndex + 1).trim();
              
              if (tagsValue.startsWith('[') && tagsValue.endsWith(']')) {
                try {
                  const parsedTags = JSON.parse(tagsValue.replace(/'/g, '"'));
                  if (Array.isArray(parsedTags)) {
                    categoryTags.push(...parsedTags);
                  }
                } catch {
                  const tagStrings = tagsValue.slice(1, -1).split(',').map(tag => 
                    tag.trim().replace(/['"]/g, '')
                  );
                  categoryTags.push(...tagStrings);
                }
              }
            }
          } catch (error) {
            console.warn(`Failed to parse tags for ${filepath}:`, error);
          }
        }
      }
    }
  });

  // If we found dynamic tags, use them with frequency analysis
  if (categoryTags.length > 0) {
    const tagCount: Record<string, number> = {};
    categoryTags.forEach(tag => {
      const cleanTag = tag.trim();
      if (cleanTag.length > 0) {
        tagCount[cleanTag] = (tagCount[cleanTag] || 0) + 1;
      }
    });

    const topTags = Object.entries(tagCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 8)
      .map(([tag]) => tag);

    const essentialTags = [generateCategoryName(dirName), 'Tutorial', 'Development'];
    const combinedTags = [...new Set([...topTags, ...essentialTags])];

    return combinedTags.slice(0, 10);
  }

  // Fallback to JSON configuration tags
  if (config?.fallbackTags) {
    return config.fallbackTags.slice(0, 10);
  }

  // Final fallback
  return [generateCategoryName(dirName), 'Tutorial', 'Guide', 'Development'];
}

// Dynamic subcategory generation based on actual post content with JSON fallbacks
function generateSubcategories(dirName: string): string[] {
  const config = superCategoryConfig.superCategories[dirName as keyof typeof superCategoryConfig.superCategories];
  
  // First try to get dynamic subcategories from actual posts
  const blogFiles = import.meta.glob('/src/pages/blog/**/*.md', { 
    eager: true,
    query: '?raw',
    import: 'default'
  });

  const categoryPosts: any[] = [];
  
  Object.entries(blogFiles).forEach(([filepath, content]) => {
    const pathParts = filepath.split('/');
    if (pathParts.length >= 5 && pathParts[2] === 'pages' && pathParts[3] === 'blog') {
      const postCategory = pathParts[4];
      if (postCategory === dirName && typeof content === 'string') {
        const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        if (frontmatterMatch) {
          try {
            const frontmatterText = frontmatterMatch[1];
            const frontmatter: any = {};
            
            frontmatterText.split('\n').forEach((line: string) => {
              const colonIndex = line.indexOf(':');
              if (colonIndex > 0) {
                const key = line.substring(0, colonIndex).trim();
                const value = line.substring(colonIndex + 1).trim();
                frontmatter[key] = value;
              }
            });
            
            if (frontmatter.title) {
              categoryPosts.push({
                title: frontmatter.title,
                content: content,
                tags: frontmatter.tags || []
              });
            }
          } catch (error) {
            console.warn(`Failed to parse frontmatter for ${filepath}:`, error);
          }
        }
      }
    }
  });

  // If we found posts, analyze themes
  if (categoryPosts.length > 0) {
    const themes = extractContentThemes(categoryPosts);
    
    // Map themes to subcategories based on category
    if (dirName === 'web') {
      const webThemes = themes.filter(theme => 
        theme.toLowerCase().includes('react') || 
        theme.toLowerCase().includes('frontend') ||
        theme.toLowerCase().includes('ui') ||
        theme.toLowerCase().includes('css')
      );
      const backendThemes = themes.filter(theme => 
        theme.toLowerCase().includes('node') || 
        theme.toLowerCase().includes('backend') ||
        theme.toLowerCase().includes('api') ||
        theme.toLowerCase().includes('server')
      );
      const realtimeThemes = themes.filter(theme => 
        theme.toLowerCase().includes('real-time') || 
        theme.toLowerCase().includes('websocket') ||
        theme.toLowerCase().includes('chat') ||
        theme.toLowerCase().includes('realtime')
      );

      const subcategories = [];
      if (webThemes.length > 0) subcategories.push('Frontend Development');
      if (backendThemes.length > 0) subcategories.push('Backend Development');
      if (realtimeThemes.length > 0) subcategories.push('Real-time Applications');
      subcategories.push('Web Performance', 'Progressive Web Apps');
      
      return [...new Set(subcategories)].slice(0, 5);
    }
    
    const dynamicSubcategories = themes.slice(0, 4);
    const fallbackSubcategories = getFallbackSubcategories(dirName);
    
    return [...new Set([...dynamicSubcategories, ...fallbackSubcategories])].slice(0, 5);
  }

  // Fallback to JSON configuration subcategories
  if (config?.fallbackSubcategories) {
    return config.fallbackSubcategories.slice(0, 5);
  }

  // Final fallback
  return ['Getting Started', 'Advanced Topics', 'Best Practices'];
}

// Extract content themes from post titles and content
function extractContentThemes(posts: any[]): string[] {
  const allText = posts.map(post => 
    `${post.title} ${post.content} ${(post.tags || []).join(' ')}`
  ).join(' ').toLowerCase();
  
  // Extract meaningful phrases and keywords
  const themes: string[] = [];
  
  // Look for common development themes
  const themePatterns = [
    /real[-\s]?time/gi,
    /web\s+socket/gi,
    /chat\s+application/gi,
    /api\s+development/gi,
    /database\s+design/gi,
    /machine\s+learning/gi,
    /artificial\s+intelligence/gi,
    /automation\s+script/gi,
    /terminal\s+tool/gi,
    /game\s+development/gi,
    /container/gi,
    /cloud\s+service/gi,
    /version\s+control/gi,
    /smart\s+contract/gi,
    /blockchain/gi
  ];
  
  themePatterns.forEach(pattern => {
    const matches = allText.match(pattern);
    if (matches) {
      themes.push(...matches.map(match => match.trim()));
    }
  });
  
  // If no specific themes found, generate based on common words
  if (themes.length === 0) {
    const words = allText.match(/\b\w{4,}\b/g) || [];
    const wordCount: Record<string, number> = {};
    
    words.forEach(word => {
      if (!['this', 'that', 'with', 'from', 'they', 'have', 'been', 'will', 'your', 'about'].includes(word)) {
        wordCount[word] = (wordCount[word] || 0) + 1;
      }
    });
    
    const topWords = Object.entries(wordCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([word]) => word.charAt(0).toUpperCase() + word.slice(1));
    
    themes.push(...topWords);
  }
  
  return [...new Set(themes)];
}

// Fallback subcategories for when dynamic analysis doesn't find enough themes
function getFallbackSubcategories(dirName: string): string[] {
  const fallbackMappings: Record<string, string[]> = {
    'web': ['Frontend Development', 'Backend Development', 'API Integration', 'Web Performance'],
    'automation': ['CLI Tools', 'Desktop Automation', 'AI Integration', 'Productivity Scripts'],
    'ai_ml': ['Machine Learning', 'AI Applications', 'Model Training', 'AI Integration'],
    'devops': ['Containerization', 'Cloud Services', 'CI/CD', 'Infrastructure'],
    'gaming': ['Game Development', 'Interactive Applications', 'Game Engines', 'Entertainment'],
    'data_apis': ['API Design', 'Database Management', 'Data Processing', 'Web Services'],
    'system_admin': ['Version Control', 'System Administration', 'Programming Patterns', 'Best Practices'],
    'blockchain': ['Smart Contracts', 'DeFi Applications', 'Blockchain Development', 'Web3']
  };
  
  return fallbackMappings[dirName] || ['Getting Started', 'Advanced Topics', 'Best Practices', 'Tools & Frameworks'];
}

/**
 * Dynamically scan directory structure and generate Super Categories
 * Uses JSON configuration as primary source with dynamic content analysis
 */
export function generateSuperCategoriesFromDirectories(): SuperCategory[] {
  // Use import.meta.glob to dynamically scan for blog post files
  const blogFiles = import.meta.glob('/src/pages/blog/**/*.md', { 
    eager: true,
    query: '?raw',
    import: 'default'
  });

  // Extract unique directory names from file paths
  const directoryNames = new Set<string>();
  
  Object.keys(blogFiles).forEach(filepath => {
    const pathParts = filepath.split('/');
    
    // Check if file is in a subdirectory (has at least 5 parts: /src/pages/blog/{dir}/{file}.md)
    if (pathParts.length >= 5 && pathParts[2] === 'pages' && pathParts[3] === 'blog') {
      const directoryName = pathParts[4];
      // Skip if it's a file in the root blog directory
      if (!directoryName.includes('.') && directoryName !== 'blog') {
        directoryNames.add(directoryName);
      }
    }
  });

  // Generate SuperCategory objects using JSON configuration with fallbacks
  const superCategories = Array.from(directoryNames)
    .map((dirName, index) => {
      // Get configuration from JSON file (primary source)
      const config = superCategoryConfig.superCategories[dirName as keyof typeof superCategoryConfig.superCategories];
      
      // Skip if no configuration found and fallback is disabled
      if (!config && !superCategoryConfig.fallbackSettings?.showEmptyCategories) {
        console.warn(`No configuration found for category: ${dirName}, skipping...`);
        return null;
      }
      
      // Use JSON config if available, otherwise generate dynamically
      const categoryConfig = config || {
        displayName: generateCategoryName(dirName),
        description: `Tutorials and guides related to ${generateCategoryName(dirName).toLowerCase()}`,
        emoji: superCategoryConfig.fallbackSettings?.defaultEmoji || '📝',
        icon: 'document-text',
        backgroundImage: '/images/super-categories/default.webp',
        fallbackDescription: `Tutorials and guides related to ${generateCategoryName(dirName).toLowerCase()}`,
        fallbackTags: [generateCategoryName(dirName), 'Tutorial', 'Guide', 'Development'],
        fallbackSubcategories: ['Getting Started', 'Advanced Topics', 'Best Practices']
      };
      
      return {
        id: dirName,
        name: categoryConfig.displayName,
        description: generateCategoryDescription(dirName), // Always use dynamic description
        color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
        icon: categoryConfig.emoji,
        tags: generateCategoryTags(dirName), // Use dynamic tags with fallbacks
        subcategories: generateSubcategories(dirName) // Use dynamic subcategories with fallbacks
      } as SuperCategory;
    })
    .filter(Boolean) as SuperCategory[]; // Remove null entries

  // Sort alphabetically by name for consistent display
  return superCategories.sort((a, b) => a.name.localeCompare(b.name));
}

// Generate super categories dynamically from actual directory structure
export const SUPER_CATEGORIES: SuperCategory[] = generateSuperCategoriesFromDirectories();

// Fallback: Use JSON configuration if dynamic generation fails
if (SUPER_CATEGORIES.length === 0) {
  console.warn('⚠️ Dynamic super category generation failed, using JSON configuration');
  
  // Use JSON configuration as fallback
  Object.entries(superCategoryConfig.superCategories).forEach(([id, config], index) => {
    SUPER_CATEGORIES.push({
      id,
      name: (config as any).displayName,
      description: (config as any).fallbackDescription,
      color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
      icon: (config as any).emoji,
      tags: (config as any).fallbackTags,
      subcategories: (config as any).fallbackSubcategories
    });
  });
}

/**
 * Extract super category from file path
 * @param filepath - The file path relative to blog directory
 * @returns Super category directory name or empty string
 */
export function getSuperCategoryFromPath(filepath: string): string {
  const parts = filepath.split('/');
  // If file is in a subdirectory, the first part after 'blog' is the super category
  if (parts.length >= 3 && parts[0] === '..' && parts[1] === 'pages' && parts[2] === 'blog') {
    return parts[3] || '';
  }
  return '';
}

/**
 * Extract super category from URL path
 * @param url - The blog post URL
 * @returns Super category directory name or empty string
 */
export function getSuperCategoryFromUrl(url: string): string {
  if (!url || typeof url !== "string") {
    return "";
  }
  
  // Extract super category from URL pattern: /blog/{superCategory}/{slug}/
  const urlParts = url.split("/");
  const blogIndex = urlParts.indexOf("blog");
  
  if (blogIndex !== -1 && blogIndex + 2 < urlParts.length) {
    const superCategory = urlParts[blogIndex + 1];
    // Filter out numeric page indexes and empty strings
    if (!/^\d+$/.test(superCategory) && superCategory.trim() !== "") {
      return superCategory;
    }
  }
  
  return "";
}

// Get super-category for a post (purely based on directory structure)
export function getSuperCategoryForPost(slugOrUrl: string, filepath?: string): string {
  // First try to extract from URL path (primary method)
  if (slugOrUrl.includes('/blog/')) {
    const urlSuperCategory = getSuperCategoryFromUrl(slugOrUrl);
    if (urlSuperCategory) {
      return urlSuperCategory;
    }
  }
  
  // Fallback to path extraction if filepath provided
  if (filepath) {
    const pathSuperCategory = getSuperCategoryFromPath(filepath);
    if (pathSuperCategory) {
      return pathSuperCategory;
    }
  }
  
  // Last resort: try to extract from slug itself (for backward compatibility)
  const urlParts = slugOrUrl.split('/').filter(part => part && part !== 'blog');
  
  // If we have 2 parts, second part is the actual slug
  const actualSlug = urlParts.length === 2 ? urlParts[1] : urlParts[0];
  const cleanSlug = actualSlug?.replace('.md', '') || slugOrUrl;
  const slugWithoutPrefix = cleanSlug.replace(/^\d+\./, ''); // Remove number prefix
  
  // Fallback mapping for any files that might not follow the directory structure
  // This is a minimal fallback - ideally all files should be in proper directories
  const fallbackMapping: Record<string, string> = {
    'Type_Tiles': 'gaming',
    'Real-Time_Chat_With_Nodejs_like_HackChat': 'web',
    'React_Performance': 'web',
    'CSS_Grid_Flexbox': 'web',
    'PWA_Development': 'web',
    'Prayer_tracker': 'web',
    'Ghost_CMS': 'web',
    'Linux_Desktop_Notifications_on_Telegram': 'automation',
    'Unsplash_Auto_Wallpaper_Changer_Linux': 'automation',
    'CHATGPT_On_Linux_Terminal': 'automation',
    'Git-Backed-Diary': 'system_admin',
    'Web_base_Whisper': 'automation',
    'Screenshot2Translate': 'automation',
    'Tuna-Asyncio_Fine_Tuning_Llama': 'ai_ml',
    'AI_Chatbot_Development': 'ai_ml',
    'Docker_Beginners': 'devops',
    'Microservices_Architecture': 'devops',
    'Serverless_AWS_Lambda': 'devops',
    'Kubernetes_Orchestration': 'devops',
    'CICD_Pipelines': 'devops',
    'inviOSU_Rhythm_Based_Game': 'gaming',
    'Web_Scraping_Guide': 'data_apis',
    'Database_Design_Principles': 'data_apis',
    'ML_FastAPI': 'ai_ml',
    'REST_API_Design': 'data_apis',
    'GraphQL_API_Design': 'data_apis',
    'Git_Advanced': 'system_admin',
    'TypeScript_Advanced_Types': 'system_admin',
    'Blockchain_Ethereum': 'blockchain'
  };
  
  return fallbackMapping[slugWithoutPrefix] || 'web'; // default to 'web' category
}

// Get all unique super-categories from posts (based on actual directory structure)
export function getSuperCategoriesFromPosts(posts: any[]): SuperCategory[] {
  const usedCategories = new Set(
    posts.map(post => {
      const superCategory = getSuperCategoryFromUrl(post.url);
      return superCategory || 'web'; // default to web
    })
  );
  
  // Use dynamically generated categories filtered by what's actually used
  const categoryIds = Array.from(usedCategories);
  
  return SUPER_CATEGORIES.filter(cat => categoryIds.includes(cat.id));
}

// Filter posts by super-category (purely directory-based)
export function filterPostsBySuperCategory(posts: any[], superCategoryId: string): any[] {
  // Use superCategoryId directly as directory name (dynamic system)
  const targetDirectories = [superCategoryId];
  
  return posts.filter(post => {
    const postSuperCategory = getSuperCategoryFromUrl(post.url);
    return targetDirectories.includes(postSuperCategory);
  });
}

// Search posts with super-category filtering
export function searchPostsWithSuperCategories(
  posts: any[],
  query: string,
  superCategory?: string,
  difficulty?: string,
  minRating?: number
): any[] {
  let filteredPosts = posts;
  
  // Apply super-category filter
  if (superCategory) {
    filteredPosts = filterPostsBySuperCategory(filteredPosts, superCategory);
  }
  
  // Apply difficulty filter
  if (difficulty) {
    filteredPosts = filteredPosts.filter(post => 
      post.frontmatter?.difficulty === difficulty
    );
  }
  
  // Apply rating filter
  if (minRating) {
    filteredPosts = filteredPosts.filter(post => {
      const priority = post.frontmatter?.priority || 5;
      const stars = Math.max(0.25, (21 - priority) * 0.25);
      return stars >= minRating;
    });
  }
  
  // Apply text search
  if (query && query.trim()) {
    const searchTerm = query.toLowerCase().trim();
    filteredPosts = filteredPosts.filter(post => {
      const title = (post.frontmatter?.title || '').toLowerCase();
      const description = (post.frontmatter?.description || '').toLowerCase();
      const content = (post.content || '').toLowerCase();
      const tags = (post.frontmatter?.tags || []).join(' ').toLowerCase();
      
      return title.includes(searchTerm) ||
             description.includes(searchTerm) ||
             content.includes(searchTerm) ||
             tags.includes(searchTerm);
    });
  }
  
  return filteredPosts;
}

// Get learning path suggestions based on difficulty progression
export function getLearningPath(superCategoryId: string, currentLevel: string): any[] {
  const category = SUPER_CATEGORIES.find(cat => cat.id === superCategoryId);
  if (!category) return [];
  
  // Difficulty progression: Beginner -> Intermediate -> Advanced
  const difficultyOrder = ['Beginner', 'Intermediate', 'Advanced'];
  const currentIndex = difficultyOrder.indexOf(currentLevel);
  const nextLevels = difficultyOrder.slice(currentIndex + 1);
  
  return nextLevels;
}

// Export for use in other modules
export default {
  SUPER_CATEGORIES,
  getSuperCategoryForPost,
  getSuperCategoryFromUrl,
  getSuperCategoryFromPath,
  getSuperCategoriesFromPosts,
  filterPostsBySuperCategory,
  searchPostsWithSuperCategories,
  getLearningPath,
  // New intelligent emoji functions
  getSmartEmoji,
  getMatchingEmojis,
  extractBaseCategory
};