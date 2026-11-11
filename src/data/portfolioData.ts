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
  resumePath: string;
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
  isArchivedStudy?: boolean;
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

export interface HeroStat {
  value: string;
  label: string;
}

// Data
export const personalInfo: PersonalInfo = {
  name: 'Ramkumar Sharma',
  title: 'Data Analyst | Business Analyst',
  location: 'Mumbai, Maharashtra, India',
  email: 'sharmaram1804@gmail.com',
  phone: '+91 9082614612',
  linkedin: 'https://www.linkedin.com/in/ramkumar-sharma18/',
  github: 'https://github.com/ramkumar1804/',
  heroTagline: 'Turning Data Into Actionable Business Insights.',
  heroDescription: 'Final-year B.Tech Information Technology student (graduating 2027) with Honours/Minors in Data Science — building end-to-end analytics projects in SQL, Python, Power BI and Excel.',
  aboutText: 'Final-year B.Tech Information Technology student (graduating 2027) with Honours/Minors in Data Science and a strong foundation in SQL, Python, Power BI, and Excel. Skilled in data cleaning, exploratory data analysis, KPI design, and turning raw data into clear insights and business recommendations. Analytical, detail-oriented, and a fast learner with strong problem-solving and communication skills, seeking a Data Analyst role to apply analytical and technical skills to real business problems.',
  resumePath: '/assets/resume/RESUME_RAMKUMAR_SHARMA.pdf',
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

export const heroStats: HeroStat[] = [
  { value: '6,418', label: 'Telecom customers analysed' },
  { value: '3,900', label: 'Retail transactions cleaned' },
  { value: '3,732', label: 'Product listings audited' },
  { value: '3,000', label: 'Banking clients profiled' },
  { value: '84%', label: 'Churn model accuracy' },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Databases & SQL',
    icon: 'database',
    skills: ['SQL', 'PostgreSQL', 'SQL Server', 'MySQL', 'Joins', 'Window Functions', 'CTEs', 'Subqueries', 'Views', 'DBMS'],
  },
  {
    title: 'BI & Visualization',
    icon: 'bar-chart',
    skills: ['Power BI (DAX, Power Query, Data Modeling)', 'Tableau', 'Data Visualization', 'Data Storytelling', 'Business Intelligence'],
  },
  {
    title: 'Programming & Libraries',
    icon: 'python',
    skills: ['Python (Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn)'],
  },
  {
    title: 'Spreadsheet Tools',
    icon: 'table',
    skills: ['Microsoft Excel (Pivot Tables, Pivot Charts, VLOOKUP, XLOOKUP, Power Query, Power Pivot)'],
  },
  {
    title: 'Data & Analytics',
    icon: 'search',
    skills: ['Data Cleaning', 'Data Wrangling', 'Data Preprocessing', 'Exploratory Data Analysis (EDA)', 'Statistics', 'Probability', 'KPI Design', 'Customer Segmentation', 'Data Modeling', 'Data Warehousing', 'ETL/ELT', 'Business Understanding'],
  },
  {
    title: 'Machine Learning',
    icon: 'trending',
    skills: ['Machine Learning', 'Predictive Modeling', 'Feature Engineering', 'Model Evaluation'],
  },
  {
    title: 'Tools & Foundations',
    icon: 'settings',
    skills: ['Git/GitHub', 'Jupyter Notebook', 'Data Structures and Algorithms', 'Communication', 'Problem-Solving'],
  },
];

export const workflowSteps: WorkflowStep[] = [
  { step: '01', title: 'Understand the Business Problem', description: 'Define objectives, stakeholders, and key questions to answer.' },
  { step: '02', title: 'Inspect the Data', description: 'Examine data sources, structure, quality, and completeness.' },
  { step: '03', title: 'Clean & Transform', description: 'Handle missing values, outliers, duplicates, and format data for analysis.' },
  { step: '04', title: 'Explore & Analyse', description: 'Perform EDA, statistical analysis, and uncover patterns in the data.' },
  { step: '05', title: 'Build KPIs & Visualizations', description: 'Design meaningful metrics and create clear, impactful visualizations.' },
  { step: '06', title: 'Identify Insights', description: 'Extract actionable findings from analysis and connect them to business goals.' },
  { step: '07', title: 'Recommend Actions', description: 'Translate insights into concrete business recommendations and next steps.' },
];

export const projects: Project[] = [
  // FLAGSHIP PROJECTS
  {
    id: 'telecom-churn',
    title: 'Telecom Customer Churn Analysis & Prediction',
    description: 'End-to-end churn analysis and machine-learning prediction across 6,418 customer records — identifying who leaves, why they leave, and scoring 411 new joiners for retention risk.',
    technologies: ['SQL Server', 'Python', 'Scikit-learn', 'Power BI'],
    categories: ['python', 'sql', 'powerbi', 'business-analytics', 'dashboards', 'machine-learning'],
    github: 'https://github.com/ramkumar1804/telecom-customer-churn-analysis',
    isFlagship: true,
    screenshot: '/assets/screenshots/telecom-churn/summary.png',
    businessProblem: 'Competitors were taking customers faster than the business could react. Leadership needed to know who leaves, why they leave, and which retention levers were worth pulling.',
    dataContext: '6,418 customer records across 32 columns — 4,275 retained, 1,732 churned and 411 new joiners.',
    workPerformed: [
      'SQL Server extraction and validation of 6,418 records across 32 columns',
      'Churn and revenue-at-risk analysis by contract, service and support attributes',
      'Feature engineering and model preparation in Python',
      'Random Forest classification with 100 estimators, an 80:20 split and 1,202 test customers',
      'Model evaluation on accuracy, precision, recall and F1',
      '3-page Power BI dashboard covering Summary, Churn Reason and Churn Prediction',
      'Churn-risk scoring of 411 new joiners',
    ],
    keyInsights: [
      '27.0% overall churn with churned customers accounting for about 17.5% of total revenue',
      'Month-to-month contracts churn at 46.5% versus 11.0% on one-year and 2.7% on two-year terms',
      '761 customers (44% of churners) left for competitors, followed by attitude at 17% and dissatisfaction at 17%',
      'Fiber optic customers churn at 41.1%, no premium support 42.2%, no online security 42.4%',
      'The Random Forest reached 84% accuracy with precision 0.78, recall 0.65 and F1 0.71, catching 229 of 355 actual churners',
    ],
    businessRecommendations: [
      'Migrate month-to-month customers onto longer contracts',
      'Counter competitor offers with targeted retention pricing',
      'Improve support quality and response',
      'Review fiber optic pricing and reliability',
    ],
    verifiedMetrics: {
      'Customers Analysed': '6,418',
      'Columns': '32',
      'Overall Churn': '27.0%',
      'Churned Revenue Share': '~17.5%',
      'Month-to-Month Churn': '46.5%',
      'Model Accuracy': '84%',
      'Churn Class F1': '0.71',
      'New Joiners Scored': '411',
    },
    businessAreas: ['Contract Terms', 'Service Quality', 'Competitive Pressure', 'Revenue at Risk', 'Prediction'],
    pipeline: ['SQL Server', 'Python/Scikit-learn', 'Random Forest', 'Power BI', 'Retention recommendations'],
  },
  {
    id: 'customer-behaviour',
    title: 'Customer Shopping Behaviour Analysis',
    description: 'End-to-end analysis of 3,900 customer transactions across 18 features covering demographics, purchases, discounts, subscriptions, and product behaviour.',
    technologies: ['Python', 'PostgreSQL', 'SQL', 'Power BI'],
    categories: ['python', 'sql', 'powerbi', 'business-analytics', 'dashboards'],
    github: 'https://github.com/ramkumar1804/customer-behaviour-analysis',
    isFlagship: true,
    screenshot: '/assets/screenshots/customer-shopping/customer_behaviour_dashboard.png',
    businessProblem: 'Understanding customer purchasing patterns, subscription adoption, and the impact of discounts on buying behaviour to drive marketing and retention strategies.',
    dataContext: '3,900 customer transactions across 18 features covering demographics, purchases, discounts, subscriptions and product behaviour.',
    workPerformed: [
      'Imputed missing review ratings and pruned redundant columns in Pandas',
      'Engineered new features and loaded the cleaned dataset into PostgreSQL',
      'SQL for about 10 business questions — revenue by gender and age group, repeat buyers, subscribers versus non-subscribers, shipping-type comparison, top-rated products, top products per category, customer segmentation',
      'Power BI dashboard with KPI cards and slicers',
    ],
    keyInsights: [
      '3.9K customers, $59.76 average purchase, 3.75 average review rating',
      'Clothing is the top revenue category',
      'Young Adults contribute the most revenue',
      'Loyal customers form the largest segment',
      'Express-shipping customers spend slightly more than Standard',
      'Several products depend heavily on discounts',
    ],
    businessRecommendations: [
      'Target high-value customer segments with retention-focused strategies',
      'Optimise discount programmes based on customer spending patterns',
      'Develop subscription adoption campaigns for non-subscriber segments',
    ],
    verifiedMetrics: {
      'Customers': '3.9K',
      'Avg Purchase': '$59.76',
      'Avg Rating': '3.75',
    },
    businessAreas: ['Subscription Adoption', 'Customer Loyalty', 'Purchasing Behaviour', 'Marketing Strategy', 'Product Behaviour'],
    pipeline: ['Data', 'Python/Pandas', 'PostgreSQL', 'SQL Analysis', 'Power BI', 'Insights'],
  },
  {
    id: 'zepto-inventory',
    title: 'Zepto Inventory & Pricing Analysis',
    description: 'SQL-driven audit of 3,732 Zepto quick-commerce product listings across 14 categories — exposing data-quality defects, inflated category totals, and stock-out patterns.',
    technologies: ['PostgreSQL', 'pgAdmin', 'SQL'],
    categories: ['sql', 'business-analytics', 'dashboards'],
    github: 'https://github.com/ramkumar1804/zepto-inventory-pricing-analysis-sql',
    isFlagship: true,
    screenshot: '/assets/screenshots/zepto/05_stockout_rate_by_category.png',
    businessProblem: 'Category-level inventory and revenue figures could not be trusted, so stock-outs and discount behaviour could not be managed with confidence.',
    dataContext: '3,732 raw rows, 9 columns, 14 categories of Zepto quick-commerce product listings.',
    workPerformed: [
      'Removed 1 zero-price row leaving 3,731; converted prices from paise to rupees',
      'Flagged zero-weight products and detected duplicate products',
      '16 SQL queries using CTEs, window functions (SUM OVER, ROW_NUMBER), DISTINCT ON, CASE WHEN, views and GROUP BY/HAVING',
    ],
    keyInsights: [
      'A data-quality defect where the same product is tagged under multiple categories — one product appears in 7',
      'Cooking Essentials and Munchies have identical row counts of 514, stock-outs of 64 and identical revenue, so category totals are inflated',
      'Biscuits have the highest stock-out rate at 28.57%; Beverages and Dairy, Bread & Batter follow at 21.71%',
      'Products discounted 10% or more are out of stock about 6% of the time versus about 15% for 0–9% discounts — an association, not proof of cause',
    ],
    businessRecommendations: [
      'De-duplicate category tagging before reporting category revenue',
      'Prioritise replenishment for Biscuits, Beverages and Dairy',
      'Test whether deeper discounts genuinely reduce stock-outs',
    ],
    verifiedMetrics: {
      'Raw Rows': '3,732',
      'Categories': '14',
      'SQL Queries': '16',
      'Highest Stock-out': '28.57%',
    },
    businessAreas: ['Inventory Management', 'Data Quality', 'Category Analysis', 'Pricing', 'Stock-out Risk'],
    pipeline: ['PostgreSQL', 'SQL/CTEs', 'Window Functions', 'Business Insights'],
  },
  {
    id: 'banking-analytics',
    title: 'Banking Data Analytics',
    description: 'EDA and 4-page Power BI dashboard across 3,000 banking client records — tracking loan exposure, deposit behaviour, and segment-level concentration risk.',
    technologies: ['Python', 'SQL', 'Power BI', 'Excel'],
    categories: ['python', 'sql', 'powerbi', 'excel', 'business-analytics', 'dashboards'],
    github: 'https://github.com/ramkumar1804/banking-data-analytics',
    isFlagship: true,
    screenshot: '/assets/screenshots/banking/Summary.png',
    businessProblem: 'Lending exposure was not visible by client group, so the bank could not see where the loan book was concentrated or how exposed each segment was.',
    dataContext: '3,000 banking client records, 25 raw columns covering profile, product and segment fields.',
    workPerformed: [
      'EDA in Jupyter with Pandas, Matplotlib and Seaborn covering inspection, missing and duplicate checks, descriptive statistics, income-band analysis, categorical and numerical distributions and correlation analysis',
      '4-page Power BI dashboard with Home, Loan Analysis, Deposit Analysis and Summary',
      'Written project report and stakeholder presentation',
    ],
    keyInsights: [
      '11 KPIs tracked — Total Clients, Total Loan, Total Deposit, Bank Loan, Business Lending, Bank Deposit, Checking Amount, Saving Amount, Foreign Currency Amount, Total Credit Card Amount and Customer Engagement',
      'Total Loan 4.38B against Total Deposit 3.77B — loans exceed deposits by about 16%',
      'Business lending is 59% of the loan book',
      'Private Bank holds 45% of clients and loans',
      '62% of clients owe more in loans than they hold in deposits',
    ],
    businessRecommendations: [
      'Monitor concentration risk in Private Bank segment',
      'Review loan-to-deposit ratio by segment to manage liquidity exposure',
      'Identify clients with high loan-to-deposit ratios for targeted engagement',
    ],
    verifiedMetrics: {
      'Total Clients': '3,000',
      'Total Loan': '4.38B',
      'Total Deposit': '3.77B',
      'Loan-to-Deposit': '1.16x',
      'Business Lending Share': '59%',
    },
    businessAreas: ['Loan Exposure', 'Deposit Behaviour', 'Segment Risk', 'Concentration Risk', 'KPI Tracking'],
    pipeline: ['Python/Pandas', 'EDA', 'Power BI', 'Stakeholder Report'],
  },
  // ARCHIVED PRACTICE STUDIES
  {
    id: 'northwind',
    title: 'Northwind Business Analytics',
    description: 'Developed 47 SQL analyses across customers, orders, products, employees, and revenue trends using the Northwind database.',
    technologies: ['SQL', 'MySQL'],
    categories: ['sql', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/northwind-business-analytics-sql',
    isFlagship: false,
    isArchivedStudy: true,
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
      'Analysed product performance across categories and suppliers',
      'Evaluated employee revenue contribution and sales performance',
      'Tracked customer acquisition patterns over time periods',
    ],
    businessRecommendations: [
      'Prioritise high-revenue countries and categories for growth investment',
      'Develop retention strategies for top-performing customers',
      'Optimise inventory for best-selling and underperforming products',
    ],
    sqlConcepts: ['JOINs', 'GROUP BY', 'HAVING', 'Aggregate Functions', 'Date Analysis', 'KPI Analysis', 'Subqueries', 'Window Functions'],
    windowFunctions: ['RANK', 'DENSE_RANK', 'ROW_NUMBER'],
    businessAreas: ['Revenue', 'Customer Performance', 'Product Performance', 'Employee Performance', 'Customer Acquisition', 'KPIs'],
    pipeline: ['Database', 'SQL/MySQL', 'KPI Analysis', 'Business Insights'],
  },
  {
    id: 'hospital-er',
    title: 'Hospital Emergency Room Dashboard',
    description: 'Analysed 9,000+ hospital emergency-room records to uncover patient-volume, wait-time, satisfaction, and referral trends.',
    technologies: ['Excel', 'Power Query', 'Power Pivot', 'DAX'],
    categories: ['excel', 'business-analytics', 'dashboards'],
    github: 'https://github.com/ramkumar1804/hospital-emergency-room-dashboard-excel',
    isFlagship: false,
    isArchivedStudy: true,
    screenshot: '/assets/screenshots/hospital-er/Hospital_Emergency_Room_Dashboard.png',
    businessProblem: 'Understanding emergency room operational patterns to improve patient flow, reduce wait times, and optimise department referral processes.',
    dataContext: '9,000+ emergency room patient records including arrival times, wait times, satisfaction scores, department referrals, and patient demographics.',
    workPerformed: [
      'Power Query data transformations',
      'Power Pivot data modelling',
      'DAX measure development',
      'Pivot Tables and Pivot Charts creation',
      'Slicer-based interactivity',
      'Dynamic KPI development',
      'Interactive dashboard design',
    ],
    keyInsights: [
      'Identified patient volume patterns and peak arrival periods',
      'Analysed wait-time distribution across departments and time periods',
      'Evaluated patient satisfaction scores and contributing factors',
      'Mapped department referral patterns and patient flow trends',
    ],
    businessRecommendations: [
      'Optimise staffing during identified peak patient volume periods',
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
    description: 'Interactive Power BI dashboard for monitoring and analysing real-time weather conditions through dynamic visualizations and KPIs.',
    technologies: ['Power BI'],
    categories: ['powerbi', 'dashboards'],
    github: 'https://github.com/ramkumar1804/real-time-weather-dashboard-powerbi',
    isFlagship: false,
    screenshot: '/assets/screenshots/weather/real_time_weather_dashboard.png',
  },
  {
    id: 'survey',
    title: 'Data Professional Survey Dashboard',
    description: 'Power BI dashboard analysing data professional survey results through interactive visualizations and key insights.',
    technologies: ['Power BI'],
    categories: ['powerbi', 'dashboards', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/data-professional-survey-dashboard-powerbi',
    isFlagship: false,
    screenshot: '/assets/screenshots/survey/data_professional_survey_dashboard.png',
  },
  {
    id: 'madhav-ecommerce',
    title: 'Madhav E-commerce Sales Dashboard',
    description: 'Interactive Power BI dashboard analysing ecommerce sales, profit, customers, payment methods, and product performance.',
    technologies: ['Power BI', 'Power Query', 'DAX'],
    categories: ['powerbi', 'dashboards', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/madhav-ecommerce-sales-dashboard-powerbi',
    isFlagship: false,
    screenshot: '/assets/screenshots/madhav-ecommerce/madhav_ecommerce_sales_dashboard.png',
  },
  {
    id: 'mobile-sales',
    title: 'Mobile Sales Dashboard',
    description: 'Interactive Power BI dashboard analysing mobile sales performance, revenue, transactions, and product trends.',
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
    description: 'End-to-end sales analysis using Python, Pandas, MySQL and Power BI to analyse profitability, regional and product performance.',
    technologies: ['Python', 'Pandas', 'MySQL', 'Power BI'],
    categories: ['python', 'sql', 'powerbi', 'business-analytics', 'dashboards'],
    github: 'https://github.com/ramkumar1804/sales-performance-analysis',
    isFlagship: false,
    screenshot: '/assets/screenshots/sales-performance/sales_performance_dashboard.png',
  },
  {
    id: 'vrinda-store',
    title: 'Vrinda Store Sales Dashboard',
    description: "Interactive Excel dashboard analysing Vrinda Store's 2022 sales using Pivot Tables, Charts, Slicers, and KPIs.",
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
    description: 'Interactive Excel dashboard with Pivot Tables, Charts, and Slicers analysing customer purchasing behaviour.',
    technologies: ['Excel'],
    categories: ['excel', 'dashboards', 'business-analytics'],
    github: 'https://github.com/ramkumar1804/bike-sales-dashboard-excel',
    isFlagship: false,
    screenshot: '/assets/screenshots/bike-sales/bike sales dashboard.png',
  },
  {
    id: 'fnp-sales',
    title: 'FNP Sales Analysis',
    description: 'Excel dashboard using Power Query, Pivot Tables, DAX, and Slicers for sales performance and customer behaviour analysis.',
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
  { id: 'machine-learning', label: 'Machine Learning' },
];

export const businessQuestionCategories: BusinessQuestionCategory[] = [
  {
    title: 'Customer Analytics',
    questions: [
      'Who are the highest-value customers?',
      'What patterns are associated with churn?',
      'Which customer segments show different purchasing behaviour?',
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
