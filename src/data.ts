/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, TimelineItem, SkillCategory, Certificate } from './types';

export const projectsData: Project[] = [
  {
    id: 'customer-segmentation',
    title: 'Customer Segmentation for Retail Analytics',
    category: 'Python',
    shortDescription: 'Uncovered high-value customer clusters and purchasing behaviors using K-Means clustering and RFM analysis on transactional data.',
    technologies: ['Python', 'Pandas', 'scikit-learn', 'Matplotlib', 'Seaborn'],
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    githubUrl: 'https://github.com/aryan-yadav/customer-segmentation-analytics',
    liveUrl: 'https://colab.research.google.com/drive/example',
    problemStatement: 'The marketing department faced declining engagement and low conversion rates on generic, mass email campaigns. They needed to identify distinct customer segments based on real purchasing behavior to tailor personalized marketing strategies and maximize campaign ROI.',
    datasetInfo: 'Online Retail Transactional Dataset from the UCI Machine Learning Repository, capturing 541,909 individual purchase records of a UK-based registered gift retailer over a 12-month period.',
    cleaningProcess: [
      'Identified and removed duplicate transaction records (~5,200 rows).',
      'Filtered out canceled orders containing invoices starting with the letter C.',
      'Dropped records missing crucial Customer ID values (~135,000 rows) to ensure accurate user-level clustering.',
      'Detected and capped extreme monetary outliers using the Interquartile Range (IQR) method to prevent skewing cluster centroids.'
    ],
    analysisSteps: [
      'Calculated Recency (days since last purchase), Frequency (total number of invoices), and Monetary (total spend) values for each unique customer.',
      'Applied a Logarithmic transformation to correct the heavily right-skewed distributions of RFM features.',
      'Utilized the Elbow Method and Silhouette Coefficient charts to determine that K=4 was the optimal number of clusters.',
      'Trained and evaluated a standard K-Means clustering model using Scikit-Learn.',
      'Derived statistical averages of RFM metrics for each cluster to characterize the customer profiles.'
    ],
    visualizationsDescription: 'The analysis incorporates dynamic 3D Scatter Plots mapping customer centroids, RFM distribution density plots, an Elbow curve visualizing inertia reduction, and custom Seaborn cluster profile heatmaps.',
    insights: [
      'Cluster 0 ("Champions"): Represents only 12% of the customer base but generates over 47% of total revenue. They have high frequency and have bought very recently.',
      'Cluster 1 ("At Risk"): Consists of historical high-spenders who have not made a single purchase in more than 180 days (average recency of 210 days).',
      'Cluster 2 ("Loyal & Moderate"): Active shoppers who order frequently but have a moderate average cart value (~$35 per transaction).',
      'Cluster 3 ("New / Low-Value"): Customers with low monetary totals and recent first-time purchases.'
    ],
    businessRecommendations: [
      'Roll out an exclusive VIP loyalty tier and early-product-access campaigns for the "Champions" to maximize customer lifetime value (LTV).',
      'Launch an automated win-back email sequence offering a high-value discount (e.g., 20% off) targeting the "At Risk" segment before they churn completely.',
      'Implement bundle recommendations (cross-selling) at checkout targeted at the "Loyal & Moderate" segment to increase their average order value.'
    ]
  },
  {
    id: 'layoffs-eda',
    title: 'Global Tech Layoffs Exploratory Data Analysis',
    category: 'Python',
    shortDescription: 'Investigated global economic shifts, funding stages, and company-wide restructuring patterns through a clean exploratory data pipeline.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Matplotlib'],
    thumbnail: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800',
    githubUrl: 'https://github.com/aryan-yadav/global-layoffs-eda',
    problemStatement: 'Following the rapid macroeconomic shifts of 2022 to 2024, industry stakeholders wanted to analyze tech sector layoffs. The objective was to discover which locations, industries, and company funding stages were most severely impacted, as well as identify hiring/restructuring trends.',
    datasetInfo: 'Layoffs.fyi community-sourced dataset containing crowdsourced tech layoff logs worldwide, encompassing over 3,500 distinct company restructuring events.',
    cleaningProcess: [
      'Converted the raw date strings into standard Pandas Datetime formats to enable time-series slicing.',
      'Imputed missing layoff statistics using median values grouped by industry and funding stage.',
      'Standardized industry labels (e.g., merging FinTech, Cryptocurrencies, and Banking under "Finance").',
      'Replaced empty country/city records with geographic data derived from company headquarters coordinates.'
    ],
    analysisSteps: [
      'Analyzed monthly layoff trends to pinpoint peak attrition quarters.',
      'Aggregated total layoffs and average workforce percentage reductions by industry sector.',
      'Correlated total funding raised by companies against the severity and size of their layoff actions.',
      'Compared layoffs across public companies (Post-IPO) versus private startups (Series A through E).'
    ],
    visualizationsDescription: 'The project features chronological trend lines of monthly layoffs, horizontal bar charts highlighting the top 10 hardest-hit sectors, geographic bubble maps of layoff hubs, and box plots showing layoff distributions by funding round.',
    insights: [
      'The Consumer Tech, Retail, and Transportation industries suffered the highest absolute volume of employee layoffs.',
      'Established public corporations (Post-IPO) accounted for 68% of all job cuts, highlighting massive cost-containment efforts among larger firms.',
      'Layoffs reached a global peak in January 2023, with a steady downward trend emerging in late 2024.'
    ],
    businessRecommendations: [
      'Advise tech job seekers and university graduates to target mid-stage (Series B or C) startups, which exhibited the lowest relative layoff rates during the economic correction.',
      'Provide regional workforce development boards with data pointing to retail-tech and recruiting-tech layoffs to assist in designing targeted job retraining programs.'
    ]
  },
  {
    id: 'house-pricing',
    title: 'Predictive House Pricing & Market Trends',
    category: 'Python',
    shortDescription: 'Built a robust regression model to predict residential property valuations and discover key pricing drivers.',
    technologies: ['Python', 'Pandas', 'Scikit-Learn', 'SciPy', 'Matplotlib'],
    thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
    githubUrl: 'https://github.com/aryan-yadav/house-pricing-prediction',
    problemStatement: 'Buyers and real estate agencies lack a highly accurate, objective, data-driven system to predict local residential property values, leading to missed deals, overbidding, or overpriced listings.',
    datasetInfo: 'The classic Ames Housing Dataset featuring 79 detailed categorical and numerical variables describing residential homes in Ames, Iowa.',
    cleaningProcess: [
      'Addressed missing data: replaced nominal variables missing values with "None" and numerical columns with their respective neighborhood medians.',
      'Applied a natural log transformation to the target variable (SalePrice) to satisfy standard linear regression assumptions.',
      'Encoded categorical features using a combination of Target Encoding and One-Hot Encoding to control variable cardinality.',
      'Removed extreme living area outliers (> 4,000 sq ft) based on scatter plot diagnostics.'
    ],
    analysisSteps: [
      'Conducted a thorough correlation analysis, identifying "Overall Quality", "Above Grade Living Area", and "Garage Cars" as the highest price predictors.',
      'Configured and compared three regression models: Linear Regression, Ridge (L2) Regularization, and Random Forest Regressor.',
      'Fine-tuned hyperparameters using GridSearchCV with 5-fold cross-validation.',
      'Evaluated predictive performance using Root Mean Squared Error (RMSE) and R-squared metrics.'
    ],
    visualizationsDescription: 'Visual elements include residual plots showing uniform variance, feature importance histograms, actual vs. predicted price scatter plots, and a correlation coefficient heatmap.',
    insights: [
      'The "Overall Quality" metric had the single highest impact on sale price; a one-unit increase in rating corresponded to an average 12% rise in valuation.',
      'The Random Forest Regressor achieved the highest testing accuracy with an R-squared of 0.885, drastically outperforming unregularized Linear Regression.',
      'Neighborhood location was the strongest categorical price driver, with houses in "Northridge Heights" fetching the highest price per square foot.'
    ],
    businessRecommendations: [
      'Recommend that real estate developers focus investment on structural finish quality and kitchen/bath upgrades, as they yield the highest marginal return per dollar spent.',
      'Advise home sellers in Ames to list during late spring (May-June), where data trends show historical transaction volume peaking with a 3.5% seasonal premium.'
    ]
  },
  {
    id: 'hr-attrition',
    title: 'HR Attrition & Employee Health Insights',
    category: 'Power BI',
    shortDescription: 'Designed an executive interactive dashboard identifying primary drivers of employee turnover to improve corporate retention.',
    technologies: ['Power BI', 'Power Query', 'DAX', 'Data Modeling', 'Excel'],
    thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    githubUrl: 'https://github.com/aryan-yadav/hr-attrition-dashboard',
    problemStatement: 'The Human Resources department observed a sudden spike in voluntary employee turnover. This resulted in high recruitment fees and lost productivity. They required a visual diagnostic platform to identify attrition patterns across departments, tenures, and demographics.',
    datasetInfo: 'A structured HR database containing 1,470 active and former employee records, detailing job roles, satisfaction levels, compensation, and exit history.',
    cleaningProcess: [
      'Imported raw SQL tables into Power Query and standardized terminology (e.g., uniform "Yes" / "No" string states).',
      'Generated conditional columns to group age ranges into neat bands (e.g., 18-25, 26-35, etc.) for streamlined visual filters.',
      'Calculated tenure categories based on "Years at Company" to separate short-term from long-term tenure bands.',
      'Established a clean Star Schema data model by linking the primary fact table to department and role dimension tables.'
    ],
    analysisSteps: [
      'Authored custom DAX measures to calculate "Attrition Rate", "Active Employee Count", and "Average Salary" dynamically.',
      'Created cross-filter matrices assessing job satisfaction indices against overtime status and work-life balance ratings.',
      'Performed year-over-year attrition trend analysis to identify seasonal employee exit patterns.'
    ],
    visualizationsDescription: 'A multi-page interactive Power BI dashboard featuring dynamic KPI cards, department-wise attrition bar charts, work-life balance scatter charts, and drill-through profiles for individual high-risk roles.',
    insights: [
      'Employees working frequent overtime exhibited a severe 38.2% attrition rate, compared to a company baseline of just 16%.',
      'The Research & Development and Sales departments accounted for the highest absolute volume of resignations.',
      'Junior Sales Representatives earning below median salaries with less than 2 years of tenure represented the single highest voluntary exit demographic.'
    ],
    businessRecommendations: [
      'Introduce a cap on maximum weekly overtime hours or transition to a compensatory overtime pay framework to combat burnout.',
      'Re-evaluate the base compensation scales for entry-level Sales roles to align with competitive local market benchmarks.',
      'Initiate "Stay Interviews" led by HR during the 1-year tenure mark, focusing on career progression pathways to protect early retention.'
    ]
  },
  {
    id: 'supply-chain',
    title: 'Supply Chain Sales & Inventory Optimizer',
    category: 'Power BI',
    shortDescription: 'Engineered a logistics operations dashboard tracking sales performance, shipping delays, and inventory turnovers.',
    technologies: ['Power BI', 'DAX', 'Excel', 'Data Modeling', 'Power Query'],
    thumbnail: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    githubUrl: 'https://github.com/aryan-yadav/supply-chain-dashboard',
    problemStatement: 'A global logistics provider suffered from delayed shipping times and high warehouse stockout frequencies, impacting customer satisfaction and revenue. Leadership lacked a cohesive, high-level operational overview to track warehouse performance and carrier speed.',
    datasetInfo: 'Unified logistics transactional records spanning 50,000 orders across 4 international warehouse nodes.',
    cleaningProcess: [
      'Split messy full customer address strings into distinct "Country", "State", and "City" columns using Power Query delimiters.',
      'Handled null values in "Ship Date" by cross-referencing carrier logs to resolve system latency discrepancies.',
      'Wrote a custom DAX Date Table (Calendar Dimension) supporting time-intelligence functions like Year-to-Date (YTD) and rolling averages.'
    ],
    analysisSteps: [
      'Programmed DAX formulas calculating key metrics: "Average Transit Days", "Out-of-Stock Frequency", and "Inventory Turnover Ratio".',
      'Segmented order delivery speeds across three major shipping carriers to rank operational efficiency.',
      'Analyzed correlations between stockout events and peak seasonal purchasing holidays.'
    ],
    visualizationsDescription: 'The dashboard boasts a comprehensive regional Choropleth Map showing delivery times, fulfillment target gauge charts, a dynamic warehouse delay matrix, and line charts showing inventory level fluctuations.',
    insights: [
      'The warehouse located in Frankfurt, Germany experienced 18% longer shipping delays, primarily caused by freight carrier scheduling bottlenecks.',
      'High-demand electronics SKUs regularly went out of stock on weekends, resulting in an estimated 4.2% weekly loss in potential sales volume.'
    ],
    businessRecommendations: [
      'Reallocate 20% of Frankfurt warehouse volume to regional partner hubs to mitigate local carrier bottlenecks.',
      'Establish a "Safety Stock Buffer" threshold of 15% in the inventory replenishment system for the top 10 highest-volume electronics SKUs.'
    ]
  },
  {
    id: 'financial-credit-risk',
    title: 'Financial Credit Risk Assessment System',
    category: 'Full-Stack Analytics',
    shortDescription: 'Developed a unified credit appraisal pipeline combining database queries, statistical modeling, and visual insights.',
    technologies: ['SQL', 'MySQL', 'Python', 'Pandas', 'Power BI', 'DAX'],
    thumbnail: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=800',
    githubUrl: 'https://github.com/aryan-yadav/credit-risk-analytics',
    problemStatement: 'Lending institutions suffer from loan defaults when issuing credit. Credit risk analysts need an integrated, reproducible data workflow to extract customer applicant data from relational databases, predict default probabilities, and visualize total institutional risk exposure.',
    datasetInfo: 'Credit applicant profiles and historical loan repayment records containing financial indicators such as debt-to-income ratio, savings levels, and employment history.',
    cleaningProcess: [
      'Wrote structured MySQL queries to join customer demographic tables with active transaction and repayment history logs.',
      'Used Python (Pandas) to clean null records, handle skewed income figures, and convert nominal values into binary credit flags.',
      'Exported the consolidated, cleaned structured datasets back into a MySQL relational database schema.'
    ],
    analysisSteps: [
      'Created complex SQL queries utilizing Common Table Expressions (CTEs) and Window Functions to segment applicants by debt ratios.',
      'Developed a statistical Logistic Regression classification model in Python to generate individual applicant default probabilities.',
      'Directly linked Power BI to the MySQL server database via Import Mode to ingest the modeled scoring outputs.'
    ],
    visualizationsDescription: 'Includes a Risk Heatmap matrix, dynamic default probability gauges, loan distribution charts, and filter controls segmented by applicant occupation, home ownership, and credit purpose.',
    insights: [
      'Applicants with less than 1 year of continuous employment who are currently renting displayed a 3.2x higher rate of loan defaults compared to home-owners.',
      'Adding a co-signer or joint-applicant reduced the average default probability of high-risk files by 24% across all age categories.'
    ],
    businessRecommendations: [
      'Increase the required minimum credit rating score threshold specifically for applicants with under 1 year of employment who do not own property.',
      'Offer a 1.25% interest rate discount incentive for loan applications backed by a qualified co-signer to secure lower-risk asset portfolios.'
    ]
  }
];

export const timelineData: TimelineItem[] = [
  {
    id: 'edu-1',
    type: 'education',
    title: 'BA Programming',
    organization: 'Delhi University School of Open Learning (SOL)',
    duration: '2024 - Present',
    description: [
      'Currently pursuing undergraduate degree focusing on core computational and data concepts.',
      'Actively balancing university coursework with immersive professional analytics training and independent project building.'
    ]
  },
  {
    id: 'intern-1',
    type: 'internship',
    title: 'Data Analyst Intern',
    organization: 'Mindmore',
    duration: 'Jan 2026 - May 2026',
    description: [
      'Collaborated directly with senior team members on data gathering, cleaning, and formatting workflows using SQL and Excel.',
      'Wrote automated Python scripts for ad-hoc exploratory analysis, reducing manual spreadsheet reporting time by 15%.',
      'Created clear visual summaries and supported cross-functional team dashboards in Power BI, gaining exposure to collaborative corporate environments.'
    ]
  },
  {
    id: 'cert-1',
    type: 'certification',
    title: 'Complete Data Analyst Program',
    organization: 'Dice Academy',
    duration: '2025',
    description: [
      'Completed a rigorous, professional program covering industry-standard data analysis and visualization technologies.',
      'Mastered relational database concepts in MySQL, descriptive/inferential statistics, advanced Power BI modeling, and Python analytics libraries.'
    ]
  }
];

export const skillsCategories: SkillCategory[] = [
  {
    title: 'Programming',
    skills: ['Python', 'SQL']
  },
  {
    title: 'Visualization',
    skills: ['Power BI', 'Excel']
  },
  {
    title: 'Database',
    skills: ['MySQL']
  },
  {
    title: 'Python Libraries',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn']
  },
  {
    title: 'Automation',
    skills: ['Power Query']
  },
  {
    title: 'Core Methodologies',
    skills: ['Data Cleaning', 'Statistics', 'EDA', 'Dashboard Design']
  }
];

export const certificatesData: Certificate[] = [
  {
    id: 'cert-da-academy',
    title: 'Complete Data Analyst Program Certification',
    issuer: 'Dice Academy',
    issueDate: 'December 2025',
    credentialId: 'DA-2025-9982-A',
    skillsLearned: ['Python Data Science', 'SQL Queries & Joins', 'Advanced Power BI Dashboards', 'Statistical Data Analysis']
  },
  {
    id: 'cert-google-da',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Coursera / Google',
    issueDate: 'October 2025',
    credentialId: 'GDA-PROF-8871-F',
    skillsLearned: ['Data Cleaning', 'R Programming', 'Data Calculations', 'Presentation & Visualization']
  },
  {
    id: 'cert-hackerrank-sql',
    title: 'SQL (Advanced) Skills Certificate',
    issuer: 'HackerRank',
    issueDate: 'August 2025',
    credentialId: 'HR-SQL-ADV-0091',
    skillsLearned: ['Subqueries & Joins', 'Common Table Expressions', 'Window Functions', 'Query Optimization']
  }
];
