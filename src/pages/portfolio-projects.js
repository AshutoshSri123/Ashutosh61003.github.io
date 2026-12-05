export const projects = [
    {
        title: 'Parkinson’s Detection',
        category: 'Biomedical ML',
        timeline: 'Apr 2026',
        description: 'Voice-based Parkinson’s detection research focused on leakage prevention and explainable predictions.',
        role: 'Machine learning, validation design, explainability, and biomedical AI experimentation',
        links: [
            { label: 'Project report', href: '/files/parkinsons-disease-report.pdf' },
        ],
        problem: 'Built a voice-based biomedical ML framework focused on preventing data leakage while improving transparency for clinical-style model interpretation.',
        approach: [
            'Used GroupKFold validation to reduce leakage risk across voice-based biomedical samples.',
            'Applied TVAE synthesis, Honest SMOTE, and L1-SVM feature selection to strengthen the modeling pipeline.',
            'Built XGBoost, LightGBM, and CatBoost ensemble workflows for classification experiments.',
            'Used SHAP explainability to make model behavior more transparent.'
        ]
    },
    {
        title: 'Rainbow Coloring',
        category: 'Graph algorithms',
        timeline: 'Nov 2025',
        description: 'Fuzzy logic and rainbow coloring algorithm project across graph families.',
        role: 'Algorithm design, graph traversal, optimization, and implementation',
        links: [
            { label: 'Project report', href: '/files/fuzzy-rainbow-coloring.pdf' },
        ],
        problem: 'Co-led a graph algorithm project combining fuzzy logic with rainbow coloring across multiple graph structures.',
        approach: [
            'Implemented alpha-cut graph construction for fuzzy graph analysis.',
            'Built BFS and DFS checks for graph traversal and validation.',
            'Developed spanning-tree coloring and greedy optimization logic.',
            'Tested across line, tree, star, cyclic, wheel, bipartite, and complete graphs.'
        ]
    },
    {
        title: 'SCOPE',
        category: 'iOS solar estimator',
        timeline: 'Aug 2025',
        description: 'SwiftUI app estimating solar output from roof, location, and weather data.',
        role: 'iOS development, Core ML integration, data flows, and product experience design',
        links: [
            { label: 'GitHub', href: 'https://github.com/AshutoshSri123/SCOPE' },
        ],
        problem: 'Developed a Solar Capacity Output Potential Estimator for predicting solar generation from user location, roof area, and weather inputs.',
        approach: [
            'Built the iOS experience in SwiftUI using MVVM architecture, maps, and onboarding.',
            'Used Core Location and WeatherKit with REST data to collect contextual inputs.',
            'Integrated Core ML regression for solar generation estimation.',
            'Designed the app around location, roof-area inputs, weather context, and prediction output.'
        ]
    },
    {
        title: 'E-commerce Analytics',
        category: 'Data analysis system',
        timeline: 'Sep 2025',
        description: 'Python and SQL analytics pipeline for revenue, segmentation, and visualization.',
        role: 'Data modeling, SQL analysis, ETL, visualization, and notebook reporting',
        links: [
            { label: 'GitHub', href: 'https://github.com/AshutoshSri123/SQL_Python_EcommerceProject' },
        ],
        problem: 'Created an analytics system for e-commerce data covering ingestion, relational modeling, querying, segmentation, and revenue analysis.',
        approach: [
            'Built CSV ETL flows to move raw data into an analysis-ready structure.',
            'Designed relational schema and complex SQL queries for business analysis.',
            'Created segmentation, revenue analysis, and visualizations.',
            'Documented analysis workflows in Jupyter notebooks.'
        ]
    },
    {
        title: 'Dash Scorecard',
        category: 'iOS cricket app',
        timeline: 'Jul 2025',
        description: 'SwiftUI scorekeeping app with ball-by-ball tracking and final scorecards.',
        role: 'SwiftUI development, state management, OOP game logic, and sports product flow',
        links: [
            { label: 'GitHub', href: 'https://github.com/AshutoshSri123/DASH-Cricket-App' },
        ],
        problem: 'Built a cricket scorekeeping app for dynamic teams, innings management, ball-by-ball tracking, and final scorecards.',
        approach: [
            'Implemented the app in Swift and SwiftUI.',
            'Designed ball-by-ball tracking, team setup, innings flow, and final scorecard states.',
            'Used OOP game logic and state management to keep score updates consistent.',
            'Focused on fast in-match scoring accuracy and clear score summaries.'
        ]
    },
    {
        title: 'Infant Cry Classifier',
        category: 'Deep learning',
        timeline: 'Nov 2024',
        description: 'Deep learning system classifying infant cries into five categories.',
        role: 'Deep learning experimentation, audio preprocessing, model comparison, and reporting',
        links: [
            { label: 'GitHub', href: 'https://github.com/AshutoshSri123/CrySense' },
        ],
        problem: 'Classified infant cries into five categories using audio preprocessing and multiple deep learning approaches.',
        approach: [
            'Used the Donate A Cry Corpus for infant cry classification experiments.',
            'Built ResNet-50 spectrogram workflows and YAMNet embedding experiments.',
            'Used MFCC neural networks with Librosa preprocessing.',
            'Trained with Adam optimization using TensorFlow and Keras.'
        ]
    },
    {
        title: 'LMS',
        category: 'Flurn learning platform',
        timeline: 'Flurn internship',
        description: 'Learning management system for classes, learners, content, and program operations.',
        role: 'Product discovery, PRD writing, workflow mapping, and cross-functional execution at Flurn',
        problem: 'Worked on a learning management system to help Flurn organize learning programs, content flows, learner progress, and teacher operations in one product surface.',
        approach: [
            'Mapped core LMS workflows across students, teachers, content teams, and program managers.',
            'Defined product requirements for class management, content access, and operational visibility.',
            'Translated teacher and operations needs into user flows and wireframe-level product decisions.',
            'Partnered across design and engineering to clarify scope, edge states, and release priorities.'
        ]
    },
    {
        title: 'Progress Tracker',
        category: 'Flurn analytics',
        timeline: 'Flurn internship',
        description: 'Progress tracking product for learner outcomes, completion, and engagement visibility.',
        role: 'Metrics definition, dashboard thinking, user flows, and product requirement writing at Flurn',
        problem: 'Created product thinking for tracking learner progress so teachers and operations teams could understand completion, engagement, and learning movement over time.',
        approach: [
            'Defined the key progress states teachers and program teams needed to monitor.',
            'Mapped how completion, attendance, engagement, and learner milestones could be surfaced.',
            'Created wireframe-level flows for reviewing individual and cohort-level progress.',
            'Connected progress visibility to retention, engagement, and intervention decisions.'
        ]
    },
    {
        title: 'Post Login UX',
        category: 'Flurn activation',
        timeline: 'Flurn internship',
        description: 'Post-login experience redesign for clearer next steps and better user activation.',
        role: 'UX audit, activation flow design, wireframing, and product prioritization at Flurn',
        problem: 'Worked on the post-login experience to reduce ambiguity after sign-in and help users quickly understand the next best action inside the product.',
        approach: [
            'Audited the first moments after login across teacher and learner workflows.',
            'Identified missing context, unclear navigation, and friction in next-step discovery.',
            'Designed clearer post-login states around pending actions, classes, content, and progress.',
            'Prioritized UX improvements based on activation impact and implementation effort.'
        ]
    },
    {
        title: 'Teacher Trainer',
        category: 'Flurn teacher enablement',
        timeline: 'Flurn internship',
        description: 'Teacher training product to support onboarding, practice, and continuous enablement.',
        role: 'Product scoping, teacher workflow discovery, PRD writing, and enablement experience design at Flurn',
        problem: 'Designed product direction for a teacher trainer experience that could help teachers onboard, understand Flurn workflows, and improve delivery quality.',
        approach: [
            'Mapped teacher onboarding needs and recurring training moments.',
            'Structured training flows around tasks, content, practice, and feedback.',
            'Defined product requirements for teacher learning modules and completion signals.',
            'Considered how training progress could connect with teacher support and quality reviews.'
        ]
    },
    {
        title: 'Music Learning Platform',
        category: 'Flurn interactive learning',
        timeline: 'Flurn internship',
        description: 'Interactive music learning concept for guided practice, engagement, and progress.',
        role: 'Learning experience design, interaction mapping, product discovery, and PRD support at Flurn',
        problem: 'Worked on an interactive music learning platform concept to make practice more engaging, structured, and measurable for learners and teachers.',
        approach: [
            'Mapped learner practice journeys across lesson discovery, guided practice, and feedback.',
            'Explored interaction patterns for making music learning feel active rather than passive.',
            'Defined progress and engagement signals for learners, teachers, and program teams.',
            'Framed product requirements around practice loops, content structure, and learner motivation.'
        ]
    },
    {
        title: 'Teacher Evaluation',
        category: 'Flurn performance system',
        timeline: 'Flurn internship',
        description: 'Teacher evaluation system for performance analytics, feedback, and quality tracking.',
        role: 'Product discovery, analytics framing, teacher research, and metrics definition at Flurn',
        problem: 'Worked on teacher evaluation and analytics to help teams understand teaching quality, performance signals, and support needs.',
        approach: [
            'Defined teacher performance signals across engagement, delivery, feedback, and learner outcomes.',
            'Used discovery inputs from teacher and student workflows to frame evaluation needs.',
            'Mapped dashboard and review flows for performance analytics.',
            'Connected evaluation metrics to support, training, and operational quality decisions.'
        ]
    },
    {
        title: 'Fire Response Vehicle',
        category: 'Embedded robotics',
        timeline: 'Mar 2025',
        description: 'Autonomous vehicle for rapid fire detection, navigation, and targeted suppression.',
        role: 'Embedded systems, sensor integration, navigation logic, and hardware prototyping',
        problem: 'Built an autonomous fire extinguisher vehicle to detect flames, navigate hazardous spaces, and reduce the need for direct human intervention in industrial or remote firefighting scenarios.',
        approach: [
            'Used IR and UV sensors for precise flame detection in hazardous environments.',
            'Integrated ultrasonic sensors for obstacle avoidance while navigating toward fire sources.',
            'Developed a targeted suppression system using a power water pump and controlled nozzle.',
            'Built the embedded control flow with Arduino and Embedded C/C++.'
        ]
    },
    {
        title: 'AIChatGemma',
        category: 'iOS AI chatbot',
        timeline: 'Aug 2025',
        description: 'Gemma3-based iOS chatbot with local AI responses and secure authentication.',
        role: 'iOS development, AI integration, authentication, and MVVM architecture',
        problem: 'Built an iOS AI chatbot app that runs Gemma3 locally through Ollama to answer user queries with privacy-conscious, on-device style processing.',
        approach: [
            'Integrated Gemma3 locally through Ollama for intelligent query responses.',
            'Implemented Google Sign-In and Firebase Authentication for secure login.',
            'Structured the app with SwiftUI and Swift using separated authentication, chat, and AI logic.',
            'Used MVVM and REST APIs to keep interaction flows clean and maintainable.'
        ]
    },
    {
        title: 'CherryChat',
        category: 'AI web companion',
        timeline: 'Pitch deck product',
        description: 'Universal AI and community chat overlay for websites.',
        role: 'Founder-led product strategy, product development, growth planning, and business model design',
        links: [
            { label: 'Project report', href: '/files/cherrychat-pitchdeck.pdf' },
        ],
        problem: 'Website visitors often lack clarity, peer support, and timely help, while website owners lack real-time insight into user pain points and repeated questions.',
        approach: [
            'Designed a universal website chat overlay that combines peer discussion with AI-powered answers.',
            'Defined workflows where the AI scans website content and answers user questions instantly.',
            'Planned flagged queries, chat analytics, sentiment insights, and feedback forwarding for website owners.',
            'Built a freemium and subscription model with analytics, AI customization, branding, and advertising options.'
        ]
    },
    {
        title: 'Guess The Cricketer',
        category: 'Cricket product game',
        timeline: 'Product report',
        description: 'guessthecricketer.com product concept for a cricket guessing game experience.',
        role: 'Product requirement writing, game-loop design, UX framing, and launch planning',
        links: [
            { label: 'Project report', href: '/files/guess-the-cricketer-product-report.pdf' },
            { label: 'Live site', href: 'https://guessthecricketer.com' },
        ],
        problem: 'Cricket fans need a lightweight, repeatable game experience that turns player knowledge into a quick challenge they can play, share, and revisit.',
        approach: [
            'Defined the core guessing loop around clue reveal, attempts, feedback, and completion states.',
            'Mapped user flows for first play, repeat play, result sharing, and content refresh.',
            'Framed product requirements around simple onboarding, fast rounds, mobile-first interaction, and retention hooks.',
            'Outlined launch priorities for content quality, daily challenges, and social distribution.'
        ]
    },
    {
        title: 'Police Asset Watch',
        category: 'Inventory management',
        timeline: 'Product concept',
        description: 'Centralized hardware inventory system for asset tracking, maintenance, and reporting.',
        role: 'Product architecture, workflow mapping, system design, and technical planning',
        problem: 'Designed a centralized inventory management product to address inaccurate records, inefficient allocation, lifecycle gaps, compliance risk, and cost leakage in hardware-heavy departments.',
        approach: [
            'Mapped role-specific workflows for admins and regular users across asset registration, allocation, requests, approvals, maintenance, and reporting.',
            'Planned predictive maintenance, automated storage updates, barcode/RFID tracking, and analytics dashboards.',
            'Designed a web stack with React, Node/Express, JWT, MongoDB, WebSocket, Chart.js/D3, Google Maps, and scanner APIs.',
            'Framed security, compliance, auditing, and integration needs for existing department systems.'
        ]
    },
    {
        title: 'Provider Data Validation',
        category: 'Agentic healthcare AI',
        timeline: 'Product concept',
        description: 'Agentic AI system for validating and enriching healthcare provider directories.',
        role: 'AI system design, data validation strategy, workflow design, and KPI planning',
        links: [
            { label: 'Project report', href: '/files/provider-data-validation.pdf' },
        ],
        problem: 'Healthcare payer directories often contain inaccurate provider addresses, phone numbers, credentials, and inconsistent records across web, app, and print surfaces.',
        approach: [
            'Designed a master-agent workflow that schedules and monitors provider validation cycles.',
            'Planned worker agents for web scraping, API cross-checks, enrichment from public registries, QA scoring, fraud flagging, and directory updates.',
            'Used public web sources, NPI Registry APIs, medical board sites, and Google Maps API as validation inputs.',
            'Framed dashboards and prioritized review queues for manual checks.'
        ]
    },
    {
        title: 'CricAbode',
        category: 'Cricket fan platform',
        timeline: 'Pitch deck product',
        description: 'Interactive cricket fan platform for predictions, simulations, polls, and real-time chat.',
        role: 'Product strategy, market positioning, fan workflow design, metrics, and roadmap planning',
        links: [
            { label: 'Project report', href: '/files/cricabode.pdf' },
            { label: 'Live site', href: 'https://cricabode.vercel.app/' },
        ],
        problem: 'Cricket fans jump between score apps, fantasy apps, social media, polls, and group chats because there is no dedicated place for live predictions, simulations, and fan discussion together.',
        approach: [
            'Designed a platform with live points tables, match schedules, what-if simulator, playoff odds, prediction polls, team servers, private DMs, and profiles.',
            'Defined target users as active IPL fans who debate in WhatsApp groups, social platforms, and score apps.',
            'Created competitive positioning against Cricbuzz, Reddit, Discord, fantasy apps, and ESPN Cricinfo.',
            'Planned growth through cricket groups, fan pages, university hubs, creator partnerships, simulation scenarios, and programmatic SEO.'
        ]
    },
    {
        title: 'RailOne Super Route',
        category: 'AI travel planner',
        timeline: 'Product concept',
        description: 'AI-powered multimodal journey planner and auto-booking system.',
        role: 'Product strategy, AI agent flow design, decision scoring, and growth impact modeling',
        links: [
            { label: 'Project report', href: '/files/rail-one-app.pdf' },
        ],
        problem: 'When direct trains are unavailable or waitlisted, travelers often leave the rail app to manually compare buses, flights, connecting trains, and backup routes.',
        approach: [
            'Designed a Super-Route Agent that asks users four preference questions around time, budget, savings, and assured travel.',
            'Planned AI route discovery across direct trains, connecting trains, split journeys, train-bus combos, local transport, and waitlist backups.',
            'Defined a decision engine that scores route options and returns the top three recommendations with full breakdowns.',
            'Outlined an auto-booking agent that books each selected leg one by one.'
        ]
    },
    {
        title: 'Krishi Vyapaar',
        category: 'Agri marketplace',
        timeline: 'Product concept',
        description: 'Direct farmer-to-buyer marketplace with negotiation, matching, and multilingual support.',
        role: 'Product design, mobile app architecture, marketplace workflow design, and feature planning',
        links: [
            { label: 'Project report', href: '/files/krishi-vyapaar.pdf' },
        ],
        problem: 'Farmers face dependency on middlemen, limited market access, price fluctuations, low bargaining power, and lack of digital tools for direct buyer access.',
        approach: [
            'Designed direct farmer-to-buyer flows with transparent pricing, fair payments, and real-time inventory management.',
            'Planned price negotiation, KisanConnect, geo-based buyer-farmer matching, ratings, feedback, and multilingual support.',
            'Mapped use cases for searching products, managing inventory, accepting negotiations, viewing orders, and chatting.',
            'Planned a Kotlin Jetpack Compose and Firebase architecture with Firestore, Realtime Database, Auth, Cloud Messaging, Functions, and scikit-learn.'
        ]
    },
    {
        title: 'Wanderlust',
        category: 'Travel planning platform',
        timeline: 'Aug 2024',
        description: 'All-in-one travel accommodation and planning platform inspired by modern booking products.',
        role: 'Full-stack product planning, system modeling, travel UX, and web application architecture',
        links: [
            { label: 'Project report', href: '/files/wanderlust.pdf' },
        ],
        problem: 'Travel planning is fragmented across hotel search, itinerary planning, maps, transport details, attractions, and support channels, making trip planning slow and frustrating.',
        approach: [
            'Designed a platform for discovering and booking unique stays with travel convenience data.',
            'Planned map API integration for interactive maps, location search, distances, routes, and nearby attractions.',
            'Added virtual tours, AI-powered chatbot support, dynamic pricing, and personalized recommendations.',
            'Modeled the system with UML, DFD, ER diagrams, and backend/frontend requirements.'
        ]
    },
    {
        title: 'Xeno Dashboard',
        category: 'CRM homepage UX',
        timeline: 'PM assignment',
        description: 'Insight-first CRM dashboard for campaign performance, action alerts, and marketer workflows.',
        role: 'Product analysis, dashboard design, user workflow mapping, and feature justification',
        links: [
            { label: 'Project report', href: '/files/xeno-dashboard.pdf' },
        ],
        problem: 'Retail marketers and CRM teams need immediate clarity on campaign performance, revenue, customer engagement, and what to do next without navigating multiple tools.',
        approach: [
            'Mapped user roles including retail marketing managers, CRM specialists, loyalty managers, and campaign automation managers.',
            'Defined dashboard goals around glanceable clarity, faster action, quick workflows, and proactive insights.',
            'Designed modules for KPIs, real-time performance, action center alerts, AI opportunities, campaign snapshots, customer health, quick actions, and activity feed.',
            'Justified features around immediate insight, prioritization, faster execution, and team visibility.'
        ]
    }
];

export const projectGroups = [
    {
        id: 'ai-and-data',
        label: 'AI, ML & Data',
        titles: [
            'Parkinson’s Detection',
            'Infant Cry Classifier',
            'Provider Data Validation',
            'E-commerce Analytics',
            'Rainbow Coloring'
        ]
    },
    {
        id: 'apps-and-engineering',
        label: 'Apps & Engineering',
        titles: [
            'SCOPE',
            'Dash Scorecard',
            'AIChatGemma',
            'Fire Response Vehicle',
            'Wanderlust'
        ]
    },
    {
        id: 'flurn-projects',
        label: 'Flurn Product Work',
        titles: [
            'LMS',
            'Progress Tracker',
            'Post Login UX',
            'Teacher Trainer',
            'Music Learning Platform',
            'Teacher Evaluation'
        ]
    },
    {
        id: 'product-strategy',
        label: 'Product Strategy',
        titles: [
            'CherryChat',
            'Guess The Cricketer',
            'Police Asset Watch',
            'CricAbode',
            'RailOne Super Route',
            'Krishi Vyapaar',
            'Xeno Dashboard'
        ]
    }
];
