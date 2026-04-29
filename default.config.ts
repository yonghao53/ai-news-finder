export const DEFAULT_CONFIG = {
  // RSS源配置
  rssSources: [
    {
      url: 'https://techcrunch.com/category/artificial-intelligence/feed/',
      source: 'TechCrunch AI' as const,
      timeout: 10000,
      retries: 3
    },
    {
      url: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml',
      source: 'The Verge AI' as const,
      timeout: 10000,
      retries: 3
    },
    {
      url: 'https://hnrss.org/newest?q=AI&count=30',
      source: 'Hacker News' as const,
      timeout: 10000,
      retries: 3
    },
    // 中文AI新闻源
    {
      url: 'https://www.jiqizhixin.com/rss',
      source: '机器之心' as const,
      timeout: 10000,
      retries: 3
    },
    {
      url: 'https://www.qbitai.com/feed',
      source: '量子位' as const,
      timeout: 10000,
      retries: 3
    },
    {
      url: 'https://www.leiphone.com/feed',
      source: 'AI科技评论' as const,
      timeout: 10000,
      retries: 3
    }
  ],

  // 分类配置
  classification: {
    threshold: 0.3,
    minConfidence: 0.3
  },

  // 比例控制配置
  ratioControl: {
    maxRatio: 0.2, // news+source不超过20%
    verbose: true
  },

  // 输出配置
  output: {
    directory: './output',
    filenamePattern: 'ai-news-{date}.md',
    dateFormat: 'yyyy-MM-dd',
    cleanup: {
      enabled: true,
      daysToKeep: 7
    }
  },

  // 性能配置
  performance: {
    concurrentFetches: 3,
    timeout: 30000,
    maxArticlesPerSource: 50
  }
};

export type AppConfig = typeof DEFAULT_CONFIG;