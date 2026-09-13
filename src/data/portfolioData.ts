// Types
export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  heroTagline: string;
  heroDescription: string;
  aboutText: string;
}

export interface Education {
  degree: string;
  college: string;
  status: string;
  overallCGPA: string;
  recentCGPA: string;
  honours: string;
  honoursCGPA: string;
  expectedGraduation: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  categories: string[];
  github: string;
  isFlagship: boolean;
  screenshot?: string;
  businessProblem?: string;
  dataContext?: string;
  workPerformed?: string[];
  businessAreas?: string[];
  keyInsights?: string[];
  businessRecommendations?: string[];
  verifiedMetrics?: Record<string, string>;
  sqlConcepts?: string[];
  windowFunctions?: string[];
  dashboardThemes?: string[];
  pipeline?: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  file: string;
  isFeatured: boolean;
  fileType: 'pdf' | 'png';
}

export interface BusinessQuestionCategory {
  title: string;
  questions: string[];
}

export interface WhatIBringItem {
  title: string;
  description: string;
}

// Data
export const personalInfo: PersonalInfo = {
  name: 'Ramkumar Sharma',
  title: 'Data Analyst | Business Analyst',
  location: 'Mumbai, Maharashtra, India',
  email: 'sharmaram1804@gmail.com',
  phone: '+91 9082614612',
  linkedin: 'https://www.linkedin.com/in/ramkumar-sharma-843b752b8/',
  github: 'https://github.com/ramkumar1804/',
  heroTagline: 'Turning Data Into Actionable Business Insights.',
  heroDescription: 'B.Tech Information Technology student specializing in Data Science, with hands-on experience in Python, SQL, Power BI, and Excel.',
  aboutText: "I'm Ramkumar Sharma, a final-year B.Tech Information Technology student specializing in Data Science. I build practical data analytics projects using Python, SQL, Power BI, and Excel, with a focus on data cleaning, exploratory analysis, KPI development, dashboarding, customer analytics, and business recommendations.",
};

export const education: Education = {
  degree: 'Bachelor of Technology (B.Tech) in Information Technology',
  college: 'Shree L. R. Tiwari College of Engineering, Thane',
  status: '4th Year — Semester 7',
  overallCGPA: '8.32',
  recentCGPA: '8.86',
  honours: 'Data Science',
  honoursCGPA: '10.0',
  expectedGraduation: '2027',
};

export const skillCategories: SkillCategory[] = [
  {
    title: 'Python & Data Analysis',
    icon: 'python',
    skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly'],
  },
  {
    title: 'SQL & Databases',
    icon: 'database',
    skills: ['SQL', 'MySQL', 'PostgreSQL', 'SQLite', 'JOINs', 'Window Functions', 'CTEs', 'Subqueries', 'Aggregations', 'GROUP BY', 'HAVING'],
  },
  {
    title: 'Power BI',
    icon: 'bar-chart',
    skills: ['Power BI', 'DAX', 'Power Query', 'Data Modeling', 'Interactive Dashboards'],
  },
  {
    title: 'Excel',
    icon: 'table',
    skills: ['Pivot Tables', 'Pivot Charts', 'VLOOKUP', 'XLOOKUP', 'Power Query', 'Power Pivot'],
  },
  {
    title: 'Analytics',
    icon: 'search',
    skills: ['Exploratory Data Analysis', 'Data Cleaning', 'Statistical Analysis', 'KPI Design', 'Customer Segmentation', 'Business Recommendations', 'Data Storytelling'],
  },
  {
    title: 'Tools',
    icon: 'settings',
    skills: ['Git', 'GitHub', 'Jupyter Notebook'],
  },
];

export const workflowSteps: WorkflowStep[] = [
  { step: '01', title: 'Understand the Business Problem', description: 'Define objectives, stakeholders, and key questions to answer.' },
  { step: '02', title: 'Inspect the Data', description: 'Examine data sources, structure, quality, and completeness.' },
  { step: '03', title: 'Clean & Transform', description: 'Handle missing values, outliers, duplicates, and format data for analysis.' },
  { step: '04', title: 'Explore & Analyze', description: 'Perform EDA, statistical analysis, and uncover patterns in the data.' },
  { step: '05', title: 'Build KPIs & Visualizations', description: 'Design meaningful metrics and create clear, impactful visualizations.' },
  { step: '06', title: 'Identify Insights', description: 'Extract actionable findings from analysis and connect them to business goals.' },
  { step: '07', title: 'Recommend Actions', description: 'Translate insights into concrete business recommendations and next steps.' },
];

export const projects: Project[] = [
  // FLAGSHIP PROJECTS
  {
    id: 'customer-behaviour',
    title: 'Customer Shopping Behaviour Analysis',
    description: 'End-to-end analysis of 3,900+ customer transactions across 18 features covering demographics, purchases, discounts, subscriptions, and product behavior.',
    technologies: ['Python', 'Pandas', 'PostgreSQL', 'SQL', 'Power BI'],
    categories: ['python', 'sql', 'powerbi', 'business-analytics', 'dashboards'],
    github: 'https://github.com/ramkumar1804/customer-behaviour-analysis',
    isFlagship: true,
    screenshot: '/assets/screenshots/customer-shopping/customer_behaviour_dashboard.png',
    businessProblem: 'Understanding customer purchasing patterns, subscription adoption, and the impact of discounts on buying behavior to drive marketing and retention strategies.',
    dataContext: '3,900+ customer transactions across 18 features including demographics, purchase history, subscription status, discount usage, and product preferences.',
    workPerformed: [
      'Data cleaning and preprocessing of 3,900+ transactions',
      'Exploratory Data Analysis across 18 features',
      'PostgreSQL database loading and querying',
      'SQL analysis for customer segmentation',
      'Repeat-buyer and loyalty analysis',
      'Subscriber vs non-subscriber comparison',
      'High-spending discount-customer analysis',
      'Power BI dashboard development',
      'Business recommendations for marketing strategy',
    ],
    keyInsights: [
      'Identified subscription adoption patterns and their impact on purchase frequency',
      'Analyzed repeat-buyer behavior and customer loyalty indicators',
      'Explored discount usage patterns across customer segments',
      'Compared purchasing behavior between subscriber and non-subscriber groups',
      'Mapped product category preferences across demographic segments',
    ],
    businessRecommendations: [
      'Target high-value customer segments with retention-focused strategies',
      'Optimize discount programs based on customer spending patterns',
      'Develop subscription adoption campaigns for non-subscriber segments',
    ],
    businessAreas: ['Subscription Adoption', 'Customer Loyalty', 'Purchasing Behavior', 'Marketing Strategy', 'Product Behavior'],
    pipeline: ['Data', 'Python/Pandas', 'PostgreSQL', 'SQL Analysis', 'Power BI', 'Insights'],
  },
  {
    id: 'customer-churn',
    title: 'Customer Churn Analysis',
    description: 'Analyzed customer, subscription, and support data across three related tables to identify churn drivers and revenue-at-risk segments.',
    technologies: ['Python', 'SQL', 'SQLite', 'Pandas', 'Matplotlib', 'Seaborn'],
    categories: ['python', 'sql', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/customer-churn-analysis',
    isFlagship: true,
    screenshot: '/assets/screenshots/customer-churn/churn_analysis.png',
    businessProblem: 'Identifying the key factors driving customer churn and quantifying revenue at risk to enable targeted retention strategies.',
    dataContext: 'Multi-table customer database with customer demographics, subscription details, and support interaction records.',
    workPerformed: [
      'SQL extraction from multi-table database',
      'Data cleaning and feature engineering',
      'Exploratory Data Analysis',
      'Churn-risk segmentation',
      'Retention analysis by contract type',
      'Customer Lifetime Value (CLTV) impact analysis',
      'Business recommendations for retention',
    ],
    keyInsights: [
      'Identified churn rate at 28.57% with 71.43% retention across the customer base',
      'Analyzed churn patterns by contract type and customer tenure',
      'Explored relationship between support escalations and churn likelihood',
      'Assessed revenue-at-risk from high-churn customer segments',
    ],
    businessRecommendations: [
      'Focus retention efforts on high-risk customer segments identified by contract type',
      'Address support escalation patterns linked to churn',
      'Develop targeted interventions for at-risk tenure groups',
    ],
    verifiedMetrics: {
      'Churn Rate': '28.57%',
      'Retention Rate': '71.43%',
    },
    businessAreas: ['Contract Type', 'Customer Tenure', 'Support Escalation', 'Retention Opportunities', 'Revenue Risk'],
    pipeline: ['Database', 'SQL/SQLite', 'Python/Pandas', 'Matplotlib/Seaborn', 'Insights'],
  },
  {
    id: 'northwind',
    title: 'Northwind Business Analytics',
    description: 'Developed 47 SQL analyses across customers, orders, products, employees, and revenue trends using the Northwind database.',
    technologies: ['SQL', 'MySQL'],
    categories: ['sql', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/northwind-business-analytics-sql',
    isFlagship: true,
    screenshot: '/assets/screenshots/northwind/Query15_Revenue_by_Country.png',
    businessProblem: 'Comprehensive business analysis of the Northwind trading company to derive insights across revenue, customers, products, and employee performance.',
    dataContext: 'Northwind database with interconnected tables for customers, orders, products, employees, shippers, and suppliers.',
    workPerformed: [
      '47 structured SQL analyses',
      'Revenue analysis by country, category, and time period',
      'Customer performance and acquisition analysis',
      'Product performance and inventory analysis',
      'Employee performance and revenue contribution',
      'KPI development for business metrics',
    ],
    keyInsights: [
      'Identified top-performing countries and categories by revenue contribution',
      'Ranked customers by order volume and revenue generation',
      'Analyzed product performance across categories and suppliers',
      'Evaluated employee revenue contribution and sales performance',
      'Tracked customer acquisition patterns over time periods',
    ],
    businessRecommendations: [
      'Prioritize high-revenue countries and categories for growth investment',
      'Develop retention strategies for top-performing customers',
      'Optimize inventory for best-selling and underperforming products',
    ],
    sqlConcepts: ['JOINs', 'GROUP BY', 'HAVING', 'Aggregate Functions', 'Date Analysis', 'KPI Analysis', 'Subqueries', 'Window Functions'],
    windowFunctions: ['RANK', 'DENSE_RANK', 'ROW_NUMBER'],
    businessAreas: ['Revenue', 'Customer Performance', 'Product Performance', 'Employee Performance', 'Customer Acquisition', 'KPIs'],
    pipeline: ['Database', 'SQL/MySQL', 'KPI Analysis', 'Business Insights'],
  },
  {
    id: 'hospital-er',
    title: 'Hospital Emergency Room Dashboard',
    description: 'Analyzed 9,000+ hospital emergency-room records to uncover patient-volume, wait-time, satisfaction, and referral trends.',
    technologies: ['Excel', 'Power Query', 'Power Pivot', 'DAX'],
    categories: ['excel', 'business-analytics', 'dashboards'],
    github: 'https://github.com/ramkumar1804/hospital-emergency-room-dashboard-excel',
    isFlagship: true,
    screenshot: '/assets/screenshots/hospital-er/Hospital_Emergency_Room_Dashboard.png',
    businessProblem: 'Understanding emergency room operational patterns to improve patient flow, reduce wait times, and optimize department referral processes.',
    dataContext: '9,000+ emergency room patient records including arrival times, wait times, satisfaction scores, department referrals, and patient demographics.',
    workPerformed: [
      'Power Query data transformations',
      'Power Pivot data modeling',
      'DAX measure development',
      'Pivot Tables and Pivot Charts creation',
      'Slicer-based interactivity',
      'Dynamic KPI development',
      'Interactive dashboard design',
    ],
    keyInsights: [
      'Identified patient volume patterns and peak arrival periods',
      'Analyzed wait-time distribution across departments and time periods',
      'Evaluated patient satisfaction scores and contributing factors',
      'Mapped department referral patterns and patient flow trends',
    ],
    businessRecommendations: [
      'Optimize staffing during identified peak patient volume periods',
      'Address departments with longest wait times for process improvement',
      'Investigate low satisfaction score patterns for operational changes',
    ],
    dashboardThemes: ['Patient Volume', 'Wait Time', 'Satisfaction', 'Department Referrals', 'Patient Flow'],
    pipeline: ['Excel Data', 'Power Query', 'Power Pivot', 'DAX', 'Dashboard'],
  },
  // ADDITIONAL PROJECTS
  {
    id: 'weather',
    title: 'Real-Time Weather Dashboard',
    description: 'Interactive Power BI dashboard for monitoring and analyzing real-time weather conditions through dynamic visualizations and KPIs.',
    technologies: ['Power BI'],
    categories: ['powerbi', 'dashboards'],
    github: 'https://github.com/ramkumar1804/real-time-weather-dashboard-powerbi',
    isFlagship: false,
    screenshot: '/assets/screenshots/weather/real_time_weather_dashboard.png',
  },
  {
    id: 'survey',
    title: 'Data Professional Survey Dashboard',
    description: 'Power BI dashboard analyzing data professional survey results through interactive visualizations and key insights.',
    technologies: ['Power BI'],
    categories: ['powerbi', 'dashboards', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/data-professional-survey-dashboard-powerbi',
    isFlagship: false,
    screenshot: '/assets/screenshots/survey/data_professional_survey_dashboard.png',
  },
  {
    id: 'madhav-ecommerce',
    title: 'Madhav E-commerce Sales Dashboard',
    description: 'Interactive Power BI dashboard analyzing ecommerce sales, profit, customers, payment methods, and product performance.',
    technologies: ['Power BI', 'Power Query', 'DAX'],
    categories: ['powerbi', 'dashboards', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/madhav-ecommerce-sales-dashboard-powerbi',
    isFlagship: false,
    screenshot: '/assets/screenshots/madhav-ecommerce/madhav_ecommerce_sales_dashboard.png',
  },
  {
    id: 'mobile-sales',
    title: 'Mobile Sales Dashboard',
    description: 'Interactive Power BI dashboard analyzing mobile sales performance, revenue, transactions, and product trends.',
    technologies: ['Power BI'],
    categories: ['powerbi', 'dashboards', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/mobile-sales-dashboard-powerbi',
    isFlagship: false,
    screenshot: '/assets/screenshots/mobile-sales/mobile_sales_dashboard.png',
  },
  {
    id: 'bookstore',
    title: 'Bookstore Sales Analysis',
    description: 'SQL-based analysis using Books, Customers, and Orders data to explore sales, revenue, inventory, genres, and author performance.',
    technologies: ['SQL', 'PostgreSQL'],
    categories: ['sql', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/bookstore-sales-analysis-sql',
    isFlagship: false,
    screenshot: '/assets/screenshots/bookstore/bookstore.png',
  },
  {
    id: 'sales-performance',
    title: 'Sales Performance Analysis',
    description: 'End-to-end sales analysis using Python, Pandas, MySQL and Power BI to analyze profitability, regional and product performance.',
    technologies: ['Python', 'Pandas', 'MySQL', 'Power BI'],
    categories: ['python', 'sql', 'powerbi', 'business-analytics', 'dashboards'],
    github: 'https://github.com/ramkumar1804/sales-performance-analysis',
    isFlagship: false,
    screenshot: '/assets/screenshots/sales-performance/sales_performance_dashboard.png',
  },
  {
    id: 'vrinda-store',
    title: 'Vrinda Store Sales Dashboard',
    description: "Interactive Excel dashboard analyzing Vrinda Store's 2022 sales using Pivot Tables, Charts, Slicers, and KPIs.",
    technologies: ['Excel'],
    categories: ['excel', 'dashboards', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/vrinda-store-sales-dashboard-excel',
    isFlagship: false,
    screenshot: '/assets/screenshots/vrinda-store/Vrinda_Store_Dashboard.png',
  },
  {
    id: 'music-store',
    title: 'Music Store Analysis',
    description: 'SQL analysis of a digital music store database using JOINs, aggregations, subqueries, CTEs, and window functions.',
    technologies: ['SQL', 'PostgreSQL'],
    categories: ['sql', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/music-store-analysis-sql',
    isFlagship: false,
    screenshot: '/assets/screenshots/music-store/MusicDatabaseSchema.png',
  },
  {
    id: 'bike-sales',
    title: 'Bike Sales Dashboard',
    description: 'Interactive Excel dashboard with Pivot Tables, Charts, and Slicers analyzing customer purchasing behavior.',
    technologies: ['Excel'],
    categories: ['excel', 'dashboards', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/bike-sales-dashboard-excel',
    isFlagship: false,
    screenshot: '/assets/screenshots/bike-sales/bike sales dashboard.png',
  },
  {
    id: 'fnp-sales',
    title: 'FNP Sales Analysis',
    description: 'Excel dashboard using Power Query, Pivot Tables, DAX, and Slicers for sales performance and customer behavior analysis.',
    technologies: ['Excel', 'Power Query', 'DAX'],
    categories: ['excel', 'dashboards', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/fnp-sales-analysis-excel',
    isFlagship: false,
    screenshot: '/assets/screenshots/fnp/dashboard.png',
  },
];

export const certificates: Certificate[] = [
  // FEATURED
  {
    id: 'sql-intermediate-hackerrank',
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    date: 'December 2025',
    file: '/assets/certificates/Sql_intermediate_certificate_by_HackerRank.pdf',
    isFeatured: true,
    fileType: 'pdf',
  },
  {
    id: 'deloitte-data-analytics',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte (Forage)',
    date: 'September 2026',
    file: '/assets/certificates/deloitee_data_analytics_job_simulation_certificate.pdf',
    isFeatured: true,
    fileType: 'pdf',
  },
  {
    id: 'tata-genai',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata (Forage)',
    date: 'June 2026',
    file: '/assets/certificates/Genai_Powered_Data_Analytics_Job_Simulation_certificate_by_Tata.pdf',
    isFeatured: true,
    fileType: 'pdf',
  },
  {
    id: 'python-bootcamp-udemy',
    title: '100 Days of Code: The Complete Python Pro Bootcamp',
    issuer: 'Udemy',
    date: 'August 2026',
    file: '/assets/certificates/100_DAYS_OF_CODE_PYTHON_CERTIFICATE_UDEMY.pdf',
    isFeatured: true,
    fileType: 'pdf',
  },
  {
    id: 'basics-data-analytics-pw',
    title: 'Basics of Data Analytics',
    issuer: 'Physics Wallah × Microsoft',
    date: 'April 2026',
    file: '/assets/certificates/Basics_of_Data_Analytics_by_PW.pdf',
    isFeatured: true,
    fileType: 'pdf',
  },
  // ADDITIONAL
  {
    id: 'python-basic-hackerrank',
    title: 'Python (Basic)',
    issuer: 'HackerRank',
    file: '/assets/certificates/Python_basic_certificate_by_HackerRank.pdf',
    isFeatured: false,
    fileType: 'pdf',
  },
  {
    id: 'sql-basic-hackerrank',
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    file: '/assets/certificates/Sql_basic_certificate_by_HackerRank.png',
    isFeatured: false,
    fileType: 'png',
  },
  {
    id: 'data-science-analytics-hp',
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE',
    file: '/assets/certificates/Data_Science_and_Analytics_by_Hp_Life.png',
    isFeatured: false,
    fileType: 'png',
  },
  {
    id: 'ai-beginner-hp',
    title: 'AI for Beginner',
    issuer: 'HP LIFE',
    file: '/assets/certificates/Ai_for_Begineer_by_Hp_Life.pdf',
    isFeatured: false,
    fileType: 'pdf',
  },
  {
    id: 'presenting-data-hp',
    title: 'Presenting Data',
    issuer: 'HP LIFE',
    file: '/assets/certificates/Presenting_Data_by_Hp_Life.pdf',
    isFeatured: false,
    fileType: 'pdf',
  },
  {
    id: 'python-data-analysis',
    title: 'Python Data Analysis',
    issuer: 'SkillCourse',
    file: '/assets/certificates/Python_Data_Analysis_by_SkliiCourse.png',
    isFeatured: false,
    fileType: 'png',
  },
  {
    id: 'power-bi-skillcourse',
    title: 'Power BI',
    issuer: 'SkillCourse',
    file: '/assets/certificates/Power_BI_Certificate_SkillCourse.png',
    isFeatured: false,
    fileType: 'png',
  },
  {
    id: 'isro-data-analysis',
    title: 'Data Analysis',
    issuer: 'ISRO',
    file: '/assets/certificates/Isro_Data_Analysis_Certificate.pdf',
    isFeatured: false,
    fileType: 'pdf',
  },
  {
    id: 'generative-ai-pw',
    title: 'Generative AI for All',
    issuer: 'Physics Wallah',
    file: '/assets/certificates/Generative AI for all by PW certificate.pdf',
    isFeatured: false,
    fileType: 'pdf',
  },
];

export const filterCategories = [
  { id: 'all', label: 'All' },
  { id: 'python', label: 'Python' },
  { id: 'sql', label: 'SQL' },
  { id: 'powerbi', label: 'Power BI' },
  { id: 'excel', label: 'Excel' },
  { id: 'business-analytics', label: 'Business Analytics' },
  { id: 'dashboards', label: 'Dashboards' },
];

export const businessQuestionCategories: BusinessQuestionCategory[] = [
  {
    title: 'Customer Analytics',
    questions: [
      'Who are the highest-value customers?',
      'What patterns are associated with churn?',
      'Which customer segments show different purchasing behavior?',
    ],
  },
  {
    title: 'Sales & Revenue Analytics',
    questions: [
      'Which products contribute most to revenue?',
      'Which regions or categories perform best?',
      'What trends are visible over time?',
    ],
  },
  {
    title: 'KPI & Dashboard Analysis',
    questions: [
      'Which KPIs should decision-makers monitor?',
      'What changed over time?',
      'Where are operational bottlenecks?',
    ],
  },
  {
    title: 'Business Analysis',
    questions: [
      'What patterns can be identified from customer or operational data?',
      'Which segments require attention?',
      'What recommendations can be derived from the analysis?',
    ],
  },
];

export const whatIBringItems: WhatIBringItem[] = [
  {
    title: 'Analytical Thinking',
    description: 'Break business problems into measurable questions and analytical tasks.',
  },
  {
    title: 'Technical Execution',
    description: 'Python, SQL, Power BI and Excel for practical data analysis.',
  },
  {
    title: 'Business Communication',
    description: 'Translate analytical findings into clear business recommendations.',
  },
  {
    title: 'Data Storytelling',
    description: 'Present KPIs, dashboards, trends and insights clearly.',
  },
];
