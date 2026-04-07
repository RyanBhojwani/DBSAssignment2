export interface Resource {
  name: string;
  description: string;
  url?: string;
}

export interface PrepContent {
  title: string;
  slug: string;
  description: string;
  pipeline: { stage: string; description: string }[];
  topics: { name: string; items: string[] }[];
  books: Resource[];
  online: Resource[];
  sampleQuestions: string[];
}

export const prepContent: Record<string, PrepContent> = {
  'data-science': {
    title: 'Data Science',
    slug: 'data-science',
    description:
      'Data science interviews test your ability to extract insights from data, design experiments, and build predictive models. Expect a mix of statistics, SQL, coding, and business case questions.',
    pipeline: [
      { stage: 'Application & Resume Screen', description: 'Submit resume highlighting projects, publications, and technical skills. Tailor to the specific DS role (analytics, ML, experimentation).' },
      { stage: 'Recruiter Phone Screen', description: '15-30 min call. Background, motivation, and role fit. Be ready to explain your past projects concisely.' },
      { stage: 'Technical Screen / Take-Home', description: 'SQL assessment, statistics questions, or a take-home analysis project (EDA, modeling, visualization).' },
      { stage: 'On-Site Technical Rounds', description: 'Live SQL coding, probability/statistics deep dives, ML modeling discussions, and product/business case studies.' },
      { stage: 'Presentation / Case Study', description: 'Present findings from a take-home or walk through a product metric problem. Communicate insights clearly to non-technical stakeholders.' },
      { stage: 'Final / Behavioral', description: 'Culture fit, collaboration, handling ambiguity. Use STAR method for behavioral questions.' },
    ],
    topics: [
      {
        name: 'Probability & Statistics',
        items: [
          'Hypothesis testing (t-test, chi-squared, A/B testing)',
          'Probability distributions (Normal, Binomial, Poisson)',
          'Bayesian reasoning and conditional probability',
          'Central Limit Theorem and Law of Large Numbers',
          'Confidence intervals and p-values',
          'Experimental design and causal inference',
        ],
      },
      {
        name: 'SQL & Data Manipulation',
        items: [
          'Window functions (ROW_NUMBER, RANK, LAG, LEAD)',
          'CTEs and subqueries',
          'JOINs (LEFT, INNER, CROSS, self-joins)',
          'GROUP BY with HAVING, aggregations',
          'Date functions and time-series queries',
          'Query optimization basics',
        ],
      },
      {
        name: 'Machine Learning',
        items: [
          'Linear/logistic regression',
          'Decision trees, Random Forest, XGBoost',
          'Bias-variance tradeoff',
          'Regularization (L1/L2)',
          'Cross-validation strategies',
          'Feature engineering and selection',
          'Evaluation metrics (AUC, precision, recall, F1)',
        ],
      },
      {
        name: 'Python & Tools',
        items: [
          'pandas, numpy, scikit-learn fluency',
          'Data visualization (matplotlib, seaborn, plotly)',
          'Jupyter notebook best practices',
          'Basic data pipeline concepts',
        ],
      },
      {
        name: 'Product & Business Sense',
        items: [
          'Defining and tracking KPIs',
          'A/B test design and interpretation',
          'Root cause analysis',
          'Metric trade-offs and prioritization',
        ],
      },
    ],
    books: [
      { name: 'Ace the Data Science Interview (Nick Singh & Kevin Huo)', description: 'The go-to book covering SQL, probability, statistics, ML, and product questions with 201 real interview questions.' },
      { name: 'Naked Statistics (Charles Wheelan)', description: 'Approachable intro to statistics concepts — great for building intuition before technical prep.' },
      { name: 'Python for Data Analysis (Wes McKinney)', description: 'Comprehensive guide to pandas, numpy, and data wrangling in Python by the creator of pandas.' },
    ],
    online: [
      { name: 'StrataScratch', description: 'Real SQL and Python interview questions from top companies like Meta, Google, Amazon.', url: 'https://www.stratascratch.com/' },
      { name: 'LeetCode SQL Study Plan', description: 'Structured SQL practice problems from easy to hard.', url: 'https://leetcode.com/studyplan/top-sql-50/' },
      { name: 'Mode SQL Tutorial', description: 'Free, comprehensive SQL tutorial with real datasets and interactive exercises.', url: 'https://mode.com/sql-tutorial/' },
      { name: 'Brilliant.org', description: 'Interactive courses for building intuition around probability and statistics.', url: 'https://brilliant.org/courses/probability/' },
      { name: 'Kaggle Learn', description: 'Free micro-courses on Python, pandas, ML, SQL, and data visualization.', url: 'https://www.kaggle.com/learn' },
      { name: 'DataLemur', description: 'SQL interview questions with company tags and difficulty levels.', url: 'https://datalemur.com/' },
      { name: 'StatQuest (YouTube)', description: 'Josh Starmer explains statistics and ML concepts with clear, visual breakdowns.', url: 'https://www.youtube.com/@statquest' },
      { name: 'AB Testing Guide by Evan Miller', description: 'Interactive tools and articles on A/B test design and analysis.', url: 'https://www.evanmiller.org/ab-testing/' },
    ],
    sampleQuestions: [
      'How would you design an A/B test for a new checkout flow? What metrics would you track?',
      'Explain the difference between L1 and L2 regularization. When would you use each?',
      'Write a SQL query to find the top 3 products by revenue for each category in the last 30 days.',
      'A model has 95% accuracy but the stakeholder is unhappy. What could be wrong?',
      'How would you handle missing data in a dataset with 30% missingness?',
      'Explain p-value to a non-technical product manager.',
    ],
  },

  quant: {
    title: 'Quantitative Trading / Analyst',
    slug: 'quant',
    description:
      'Quant interviews are among the most rigorous in finance. Expect mental math, probability puzzles, brainteasers, and deep dives into stochastic processes and financial mathematics.',
    pipeline: [
      { stage: 'Online Assessment', description: 'Timed math/logic test. Mental arithmetic, sequences, and probability. Speed matters.' },
      { stage: 'Phone Screen', description: 'Mental math speed round, probability questions, and brainteasers. Be fast and precise.' },
      { stage: 'Technical / Math Round', description: 'Probability theory, statistics, stochastic calculus. Deeper and more rigorous than the phone screen.' },
      { stage: 'Case Study / Market Making', description: 'Simulated trading game, market making exercise, or strategy design. Test your intuition and risk management.' },
      { stage: 'Superday', description: 'Multiple back-to-back rounds with different interviewers. Mix of math, coding, behavioral, and fit.' },
    ],
    topics: [
      {
        name: 'Probability & Combinatorics',
        items: [
          'Conditional probability and Bayes theorem',
          'Expected value and variance calculations',
          'Combinatorics (permutations, combinations, stars and bars)',
          'Markov chains and random walks',
          'Geometric and negative binomial distributions',
          'Coupon collector and birthday problem variants',
        ],
      },
      {
        name: 'Mental Math & Estimation',
        items: [
          'Fast arithmetic (multiply 2-3 digit numbers mentally)',
          'Fermi estimation problems',
          'Percentage and fraction conversions',
          'Quick approximations (e.g., compound growth)',
        ],
      },
      {
        name: 'Brainteasers & Logic',
        items: [
          'Classic puzzles (e.g., 100 prisoners, hat problems)',
          'Game theory basics (Nash equilibrium)',
          'Information asymmetry problems',
          'Optimal stopping (secretary problem)',
        ],
      },
      {
        name: 'Financial Mathematics',
        items: [
          'Options pricing intuition (Black-Scholes, put-call parity)',
          'Greeks (delta, gamma, theta, vega)',
          'Risk-neutral pricing',
          'Basic stochastic calculus (Brownian motion, Ito\'s lemma)',
          'Interest rate basics and bond math',
        ],
      },
      {
        name: 'Programming',
        items: [
          'Python for data analysis and signal generation',
          'C++ basics (some firms require it)',
          'Simulation and Monte Carlo methods',
          'Basic algorithm optimization',
        ],
      },
    ],
    books: [
      { name: 'A Practical Guide to Quantitative Finance Interviews (Xinfeng Zhou)', description: 'The "green book" — the most comprehensive quant interview prep book covering probability, math, and brainteasers.' },
      { name: 'Heard on the Street (Timothy Crack)', description: 'Classic collection of quant interview questions and puzzles.' },
      { name: '50 Challenging Problems in Probability (Frederick Mosteller)', description: 'Elegant probability problems that build deep intuition.' },
      { name: 'Options, Futures, and Other Derivatives (John Hull)', description: 'The standard reference for derivatives pricing and financial math.' },
    ],
    online: [
      { name: 'Zetamac', description: 'Mental math speed trainer — the standard tool quant firms expect you to practice with.', url: 'https://arithmetic.zetamac.com/' },
      { name: 'Brainstellar', description: 'Curated quant interview puzzles and brainteasers sorted by difficulty.', url: 'https://brainstellar.com/' },
      { name: 'QuantNet Forums', description: 'Community discussions on quant interview experiences and prep strategies.', url: 'https://quantnet.com/forums/' },
      { name: 'Jane Street Puzzles', description: 'Monthly puzzles from Jane Street — great practice for the style of thinking quant firms test.', url: 'https://www.janestreet.com/puzzles/' },
      { name: 'Project Euler', description: 'Mathematical/programming problems that sharpen the quantitative thinking quant roles require.', url: 'https://projecteuler.net/' },
      { name: 'Glassdoor Quant Interview Questions', description: 'Real interview questions reported by candidates at quant firms.', url: 'https://www.glassdoor.com/Interview/quantitative-trader-interview-questions-SRCH_KO0,19.htm' },
      { name: 'Rankyourbrain', description: 'Probability and logic puzzles commonly asked in quant interviews.', url: 'https://rankyourbrain.com/' },
      { name: 'Tradertest.org', description: 'Mental math and sequences tests modeled after real trading firm assessments.', url: 'https://www.tradertest.org/' },
    ],
    sampleQuestions: [
      'Two fair dice are rolled. What is the probability the sum is greater than 8?',
      'You flip a fair coin repeatedly. What is the expected number of flips to get two heads in a row?',
      'I offer you a game: roll a die, I pay you $N where N is the face value. What would you pay to play?',
      'There are 100 balls in a bag, 99 red and 1 blue. You draw without replacement. How much would you pay for $1 if you draw the blue ball?',
      'Price a European call option intuitively without using Black-Scholes.',
      'Estimate the number of golf balls that fit in a school bus.',
    ],
  },

  ml: {
    title: 'Machine Learning',
    slug: 'ml',
    description:
      'ML engineering interviews test your ability to design, build, and deploy machine learning systems at scale. Expect coding, ML theory, system design, and research discussion rounds.',
    pipeline: [
      { stage: 'Coding Screen', description: 'LeetCode-style algorithm problems, usually in Python. Focus on data structures, algorithms, and clean code.' },
      { stage: 'ML Fundamentals Phone Screen', description: 'Questions on classical ML, deep learning, loss functions, optimization, and evaluation metrics.' },
      { stage: 'ML System Design', description: 'Design an end-to-end ML system (recommendation engine, fraud detection, search ranking). Cover data, features, model, serving, and monitoring.' },
      { stage: 'Deep Technical / Paper Discussion', description: 'Deep dive into a specific area (NLP, CV, RL). May discuss a paper you published or a recent influential paper.' },
      { stage: 'Coding + ML Round', description: 'Implement an ML algorithm from scratch (e.g., k-means, gradient descent, attention mechanism).' },
      { stage: 'Behavioral / Team Fit', description: 'Collaboration, handling ambiguity, past project deep dives. Use STAR method.' },
    ],
    topics: [
      {
        name: 'Classical ML',
        items: [
          'Linear/logistic regression, SVMs',
          'Decision trees, Random Forests, Gradient Boosting (XGBoost, LightGBM)',
          'Clustering (k-means, DBSCAN, hierarchical)',
          'Dimensionality reduction (PCA, t-SNE, UMAP)',
          'Ensemble methods and model stacking',
          'Bias-variance tradeoff and regularization',
        ],
      },
      {
        name: 'Deep Learning',
        items: [
          'Neural network fundamentals (backpropagation, activation functions)',
          'CNNs for computer vision',
          'RNNs, LSTMs, GRUs for sequence modeling',
          'Transformers and self-attention mechanism',
          'Transfer learning and fine-tuning',
          'Generative models (GANs, VAEs, diffusion)',
        ],
      },
      {
        name: 'ML System Design',
        items: [
          'Feature engineering and feature stores',
          'Training pipelines and experiment tracking (MLflow, W&B)',
          'Model serving (batch vs real-time, latency budgets)',
          'A/B testing ML models in production',
          'Model monitoring and data drift detection',
          'Handling class imbalance and label noise',
        ],
      },
      {
        name: 'Math Foundations',
        items: [
          'Linear algebra (eigenvalues, SVD, matrix operations)',
          'Calculus (gradients, chain rule, Jacobians)',
          'Optimization (SGD, Adam, learning rate schedules)',
          'Information theory (entropy, KL divergence, cross-entropy)',
        ],
      },
      {
        name: 'NLP Specifics',
        items: [
          'Tokenization and embeddings (Word2Vec, BERT, GPT)',
          'Sequence-to-sequence models',
          'Attention mechanisms and positional encoding',
          'Large language models and prompt engineering',
        ],
      },
    ],
    books: [
      { name: 'Designing Machine Learning Systems (Chip Huyen)', description: 'Covers the full ML lifecycle from data to deployment. Essential for ML system design interviews.' },
      { name: 'Machine Learning System Design Interview (Alex Xu)', description: 'Structured approach to ML system design questions with real examples.' },
      { name: 'Deep Learning (Goodfellow, Bengio, Courville)', description: 'The definitive deep learning textbook — covers theory from fundamentals to advanced topics.' },
      { name: 'Hands-On Machine Learning (Aurelien Geron)', description: 'Practical guide to ML with scikit-learn, Keras, and TensorFlow. Great for implementation practice.' },
    ],
    online: [
      { name: 'Stanford CS229 (Machine Learning)', description: 'Andrew Ng\'s ML course — foundational lecture notes and problem sets.', url: 'https://cs229.stanford.edu/' },
      { name: 'Stanford CS231n (Computer Vision)', description: 'Deep learning for visual recognition — covers CNNs, detection, segmentation.', url: 'https://cs231n.stanford.edu/' },
      { name: 'Stanford CS224n (NLP)', description: 'Natural language processing with deep learning — covers transformers, attention, LLMs.', url: 'https://web.stanford.edu/class/cs224n/' },
      { name: 'Papers With Code', description: 'Browse state-of-the-art ML papers with code implementations and benchmarks.', url: 'https://paperswithcode.com/' },
      { name: 'NeetCode 150', description: 'Curated LeetCode problems covering all major coding patterns for ML engineer interviews.', url: 'https://neetcode.io/practice' },
      { name: 'LeetCode', description: 'The standard platform for coding interview practice with thousands of problems.', url: 'https://leetcode.com/' },
      { name: 'Weights & Biases MLOps Course', description: 'Free course on ML experiment tracking, model management, and production ML.', url: 'https://www.wandb.courses/' },
      { name: 'fast.ai', description: 'Practical deep learning courses — top-down teaching approach, free and excellent.', url: 'https://www.fast.ai/' },
      { name: 'Hugging Face Course', description: 'Free NLP course covering transformers, fine-tuning, and the HF ecosystem.', url: 'https://huggingface.co/learn' },
      { name: '3Blue1Brown Neural Networks (YouTube)', description: 'Beautiful visual explanations of neural networks and linear algebra.', url: 'https://www.youtube.com/@3blue1brown' },
    ],
    sampleQuestions: [
      'Design a recommendation system for a video streaming platform. How would you handle cold start?',
      'Explain how self-attention works in a Transformer. What is the time complexity?',
      'How would you handle class imbalance in a fraud detection model?',
      'Implement k-means clustering from scratch in Python.',
      'What is the difference between BatchNorm and LayerNorm? When would you use each?',
      'Your model performs well offline but poorly in production. What could be going wrong?',
    ],
  },

  swe: {
    title: 'Software Engineering',
    slug: 'swe',
    description:
      'SWE interviews focus on data structures, algorithms, system design, and coding proficiency. Companies test your problem-solving ability, code quality, and ability to build scalable systems.',
    pipeline: [
      { stage: 'Online Assessment', description: 'Timed LeetCode-style problems (usually 2-3 problems in 60-90 minutes). Focus on correctness and efficiency.' },
      { stage: 'Phone Screen', description: 'One coding problem via shared editor. 45 minutes. Think out loud and communicate your approach.' },
      { stage: 'Technical On-Site (Coding)', description: '2-3 coding rounds. Data structures, algorithms, dynamic programming. Write clean, working code.' },
      { stage: 'System Design', description: 'Design a large-scale system (URL shortener, chat app, news feed). Focus on scalability, trade-offs, and architecture.' },
      { stage: 'Behavioral', description: 'Leadership, conflict resolution, past projects. Use STAR method. Focus on impact and collaboration.' },
    ],
    topics: [
      {
        name: 'Data Structures & Algorithms',
        items: [
          'Arrays, strings, hash maps, sets',
          'Linked lists, stacks, queues, deques',
          'Trees (BST, AVL, trie, segment tree)',
          'Graphs (BFS, DFS, Dijkstra, topological sort)',
          'Dynamic programming (1D, 2D, knapsack, LCS)',
          'Sorting and searching algorithms',
          'Heap / priority queue',
          'Union-Find (disjoint set)',
        ],
      },
      {
        name: 'System Design',
        items: [
          'Load balancing and reverse proxy',
          'Database design (SQL vs NoSQL, sharding, replication)',
          'Caching strategies (Redis, CDN, write-through)',
          'Message queues (Kafka, RabbitMQ)',
          'Microservices vs monolith',
          'API design (REST, GraphQL, gRPC)',
          'Rate limiting and circuit breakers',
          'Consistent hashing',
        ],
      },
      {
        name: 'Object-Oriented Design',
        items: [
          'SOLID principles',
          'Common design patterns (Factory, Observer, Strategy, Singleton)',
          'UML basics and class diagrams',
          'Designing a parking lot, library system, etc.',
        ],
      },
      {
        name: 'Concurrency',
        items: [
          'Threads, processes, locks, semaphores',
          'Deadlock prevention and detection',
          'Producer-consumer pattern',
          'Async programming basics',
        ],
      },
      {
        name: 'Language-Specific',
        items: [
          'Python: generators, decorators, comprehensions, GIL',
          'Java: JVM, garbage collection, collections framework',
          'JavaScript: event loop, closures, prototypal inheritance',
          'C++: memory management, smart pointers, STL',
        ],
      },
    ],
    books: [
      { name: 'Cracking the Coding Interview (Gayle McDowell)', description: 'Classic interview prep book with 189 problems and detailed solutions.' },
      { name: 'System Design Interview (Alex Xu, Vol 1 & 2)', description: 'Step-by-step walkthroughs of 20+ system design problems.' },
      { name: 'Designing Data-Intensive Applications (Martin Kleppmann)', description: 'Deep dive into distributed systems — excellent for senior SWE system design rounds.' },
      { name: 'Clean Code (Robert Martin)', description: 'Principles of writing clean, maintainable code — good for code quality discussions.' },
    ],
    online: [
      { name: 'NeetCode 150', description: 'Curated list of 150 LeetCode problems covering all major patterns. The most efficient way to prepare.', url: 'https://neetcode.io/practice' },
      { name: 'LeetCode', description: 'The standard coding interview prep platform with thousands of problems and contests.', url: 'https://leetcode.com/' },
      { name: 'Blind 75', description: 'The original curated LeetCode list — a focused subset of the most common interview problems.', url: 'https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions' },
      { name: 'NeetCode YouTube', description: 'Video explanations for every NeetCode 150 problem with clear walkthroughs.', url: 'https://www.youtube.com/@NeetCode' },
      { name: 'Grokking the System Design Interview', description: 'Visual, pattern-based approach to system design questions.', url: 'https://www.designgurus.io/course/grokking-the-system-design-interview' },
      { name: 'System Design Primer (GitHub)', description: 'Free, comprehensive system design study guide with diagrams and examples.', url: 'https://github.com/donnemartin/system-design-primer' },
      { name: 'Visualgo', description: 'Visualize data structures and algorithms step by step — great for building intuition.', url: 'https://visualgo.net/' },
      { name: 'HackerRank', description: 'Coding challenges, contests, and interview prep kits organized by domain.', url: 'https://www.hackerrank.com/' },
      { name: 'Pramp', description: 'Free peer-to-peer mock interviews — practice with real people.', url: 'https://www.pramp.com/' },
      { name: 'Tech Interview Handbook', description: 'Free curated guide covering resume, coding, system design, and behavioral prep.', url: 'https://www.techinterviewhandbook.org/' },
    ],
    sampleQuestions: [
      'Design a URL shortener (like bit.ly). How would you handle billions of URLs?',
      'Implement an LRU cache with O(1) get and put operations.',
      'Given a binary tree, find the lowest common ancestor of two nodes.',
      'Design a real-time chat application. How do you handle message ordering and delivery?',
      'Two Sum: find two numbers in an array that add up to a target. Optimize from O(n^2) to O(n).',
      'Tell me about a time you had to make a trade-off between code quality and delivery speed.',
    ],
  },
};
