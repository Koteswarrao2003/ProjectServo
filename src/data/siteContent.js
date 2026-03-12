import wasteManagementImage from "../assets/projects/waste-management.svg";
import foodOrderingImage from "../assets/projects/food-ordering.svg";
import faceMaskAiImage from "../assets/projects/face-mask-ai.svg";
import studentManagementImage from "../assets/projects/student-management.svg";
import aiChatbotImage from "../assets/projects/ai-chatbot.svg";
import onlineVotingImage from "../assets/projects/online-voting.svg";

export const imageAssets = {
  hero:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80",
  heroCard:
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80",
  about:
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
};

export const serviceList = [
  {
    title: "Full Stack Portfolio Projects",
    description: "Frontend + backend projects with deployment-ready architecture.",
  },
  {
    title: "Machine Learning Portfolios",
    description: "Data preprocessing, training, evaluation, and model reporting.",
  },
  {
    title: "Deep Learning Capstones",
    description: "CNN/RNN projects with explanation-ready documentation.",
  },
  {
    title: "Data Science Showcases",
    description: "Analysis dashboards, KPIs, and narrative-based insights.",
  },
  {
    title: "IoT Prototype Portfolios",
    description: "Sensor-driven builds with system diagrams and live demos.",
  },
  {
    title: "Custom Academic Builds",
    description: "Course-specific projects designed around your syllabus goals.",
  },
];

export const portfolioProjects = [
  {
    title: "Smart Waste Management System",
    domain: "IoT Portfolio",
    image: wasteManagementImage,
    summary: "Sensor dashboard, route analytics, and status automation.",
  },
  {
    title: "Online Food Ordering System",
    domain: "Full Stack Portfolio",
    image: foodOrderingImage,
    summary: "Complete ordering lifecycle with user/admin experience.",
  },
  {
    title: "Face Mask Detection using Deep Learning",
    domain: "AI Portfolio",
    image: faceMaskAiImage,
    summary: "Real-time computer vision inference and training pipeline.",
  },
  {
    title: "Student Management System",
    domain: "SaaS Portfolio",
    image: studentManagementImage,
    summary: "Role-based platform for attendance, grading, and reports.",
  },
  {
    title: "AI Chatbot",
    domain: "NLP Portfolio",
    image: aiChatbotImage,
    summary: "Intent detection chatbot for academic support workflows.",
  },
  {
    title: "Online Voting System",
    domain: "Secure Systems",
    image: onlineVotingImage,
    summary: "Secure vote flow with validation and tamper-aware design.",
  },
];

export const domainProjectCatalog = [
  {
    slug: "full-stack-development",
    domain: "Full Stack Development",
    shortCode: "FULL STACK DOMAIN",
    summary: "Complete web app projects with frontend, backend, admin panel, and deployment-ready structure.",
    projects: [
      {
        title: "Attendance Management System",
        image:
          "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1400&q=80",
        details:
          "Role-based web platform for attendance marking, leave handling, and automated monthly attendance reports.",
        problem:
          "Institutions struggle with manual attendance records, proxy attendance, and delayed reporting.",
        application:
          "Used by colleges and coaching centers for daily attendance workflows and parent-facing updates.",
        techStack: "React, Node.js, Express, MySQL, JWT",
        outcome: "Reduces attendance processing time by over 60% and improves data accuracy.",
      },
      {
        title: "Online Food Ordering System",
        image:
          "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1400&q=80",
        details:
          "End-to-end ordering flow with customer dashboard, cart, payment integration, and restaurant admin management.",
        problem:
          "Small restaurants need a low-cost digital ordering channel with order tracking and menu control.",
        application:
          "Deployed for campus cafeterias and local restaurants to manage dine-in, pickup, and delivery orders.",
        techStack: "React, REST APIs, Node.js, MongoDB, Stripe/Razorpay",
        outcome: "Improves order throughput and reduces front-desk call congestion.",
      },
      {
        title: "Product Online System",
        image:
          "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80",
        details:
          "E-commerce style product listing, inventory control, order tracking, and analytics dashboard for sellers.",
        problem:
          "Retail businesses need centralized product, stock, and order management across multiple categories.",
        application:
          "Useful for small online sellers managing catalog updates, inventory, and customer order lifecycle.",
        techStack: "React, Express, PostgreSQL, Redis Cache",
        outcome: "Increases catalog update speed and prevents stock mismatch issues.",
      },
    ],
  },
  {
    slug: "machine-learning",
    domain: "Machine Learning",
    shortCode: "ML DOMAIN",
    summary: "Predictive systems focused on forecasting, anomaly scoring, and data-driven decision support.",
    projects: [
      {
        title: "Flood Prediction System",
        image:
          "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1400&q=80",
        details:
          "Machine learning model using rainfall, river-level, and weather features to estimate flood-risk probability.",
        problem:
          "Disaster management authorities need earlier flood alerts for vulnerable districts.",
        application:
          "Early warning dashboard for district-level risk categorization and alert generation.",
        techStack: "Python, Scikit-learn, XGBoost, Streamlit",
        outcome: "Enables proactive evacuation planning in high-risk windows.",
      },
      {
        title: "Anomaly Detection System",
        image:
          "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80",
        details:
          "Unsupervised detection pipeline that flags unusual behavior in sensor and operational datasets.",
        problem:
          "Industrial and utility systems often miss abnormal patterns until failures occur.",
        application:
          "Continuous monitoring in IoT/ops pipelines for outlier events and preventive maintenance triggers.",
        techStack: "Python, Isolation Forest, Kafka, FastAPI",
        outcome: "Improves fault detection lead time and reduces downtime.",
      },
      {
        title: "Demand Forecasting Model",
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
        details:
          "Time-based forecasting model for inventory and service demand planning with seasonal trend handling.",
        problem:
          "Operations teams need accurate demand estimates to prevent stockouts and over-procurement.",
        application:
          "Retail and logistics planning dashboards for monthly and weekly demand prediction.",
        techStack: "Python, Prophet, Pandas, FastAPI",
        outcome: "Improves planning reliability and reduces procurement variance.",
      },
    ],
  },
  {
    slug: "iot",
    domain: "IoT",
    shortCode: "IOT DOMAIN",
    summary: "Sensor-connected solutions for real-time monitoring, alerts, and operational automation.",
    projects: [
      {
        title: "Smart Waste Management System",
        image:
          "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1400&q=80",
        details:
          "IoT bin status monitoring with route optimization dashboard and real-time collection alerting.",
        problem:
          "Municipal teams face inefficient fixed collection routes, causing overflow in high-density zones.",
        application:
          "Smart city use case for dynamic route planning based on live fill-level sensor data.",
        techStack: "Python, IoT Sensors, MQTT, Node-RED, Power BI",
        outcome: "Optimizes fuel usage and lowers missed-bin incidents.",
      },
      {
        title: "Smart Water Quality Monitor",
        image:
          "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80",
        details:
          "Real-time pH, turbidity, and contamination index tracking with threshold-based alerts.",
        problem:
          "Manual water quality checks are delayed and miss sudden contamination events.",
        application:
          "Public utility and campus water network monitoring with live safety dashboards.",
        techStack: "ESP32, Sensors, MQTT, Firebase, React Dashboard",
        outcome: "Improves response time for safety incidents and compliance checks.",
      },
      {
        title: "Industrial Equipment Health Monitoring",
        image:
          "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1400&q=80",
        details:
          "Vibration and temperature sensing pipeline for early warning of machine wear and fault conditions.",
        problem:
          "Unexpected equipment failure causes production downtime and maintenance overhead.",
        application:
          "Factory floor predictive maintenance workflows for rotating machinery.",
        techStack: "Raspberry Pi, InfluxDB, Grafana, Python",
        outcome: "Reduces unplanned shutdowns and improves maintenance scheduling.",
      },
    ],
  },
  {
    slug: "deep-learning",
    domain: "Deep Learning",
    shortCode: "DL DOMAIN",
    summary: "Advanced neural network projects for vision, fraud analysis, and forecasting use cases.",
    projects: [
      {
        title: "3D Human Pose Estimation",
        image:
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80",
        details:
          "Deep learning computer vision model for extracting and tracking 3D body joint keypoints from video.",
        problem:
          "Sports and healthcare systems require accurate body motion tracking beyond 2D estimates.",
        application:
          "Applicable for athlete posture analytics, rehab tracking, and AR motion interfaces.",
        techStack: "PyTorch, OpenCV, MediaPipe, CUDA",
        outcome: "Delivers detailed motion insights for performance and therapy workflows.",
      },
      {
        title: "Hybrid Deep Learning Model for Fraud Detection in Auto Insurance Claims",
        image:
          "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80",
        details:
          "Combined tabular and text-feature model to identify suspicious claim patterns with explainable confidence scores.",
        problem:
          "Insurance firms face high financial loss from delayed or inaccurate fraud identification.",
        application:
          "Claim-screening pipeline for risk scoring before manual auditor review.",
        techStack: "TensorFlow, NLP embeddings, LightGBM, SHAP",
        outcome: "Cuts false approvals and prioritizes high-risk claims faster.",
      },
      {
        title: "Time Series Forecasting for Peak-Hour Traffic Accidents",
        image:
          "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=80",
        details:
          "Sequence model forecasting accident spikes by time-slot using historical traffic and incident frequency data.",
        problem:
          "Traffic control teams need predictive signals to plan peak-hour enforcement and emergency readiness.",
        application:
          "Urban mobility planning for dynamic patrol and ambulance resource allocation.",
        techStack: "LSTM, Prophet, Python, GeoPandas",
        outcome: "Supports better incident prevention planning during peak-risk intervals.",
      },
    ],
  },
  {
    slug: "data-science",
    domain: "Data Science",
    shortCode: "DATA SCIENCE DOMAIN",
    summary: "Insight-focused analytics projects for dashboards, forecasting, and decision intelligence.",
    projects: [
      {
        title: "Retail Sales Analytics Dashboard",
        image:
          "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=80",
        details:
          "Interactive analytics system for sales trends, category performance, and region-wise comparison.",
        problem:
          "Retail teams struggle to identify low-performing products and seasonal demand shifts quickly.",
        application:
          "Used by business teams to monitor KPIs and optimize pricing or stock strategies.",
        techStack: "Python, Pandas, SQL, Power BI/Tableau",
        outcome: "Improves reporting speed and supports data-backed inventory decisions.",
      },
      {
        title: "Customer Churn Prediction",
        image:
          "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1400&q=80",
        details:
          "Supervised model to estimate churn probability and segment users by retention risk level.",
        problem:
          "Subscription businesses lose revenue due to delayed churn identification.",
        application:
          "Retention teams can prioritize outreach campaigns for high-risk users.",
        techStack: "Scikit-learn, XGBoost, SQL, Streamlit",
        outcome: "Improves retention planning and reduces avoidable churn.",
      },
      {
        title: "Hospital Readmission Risk Analysis",
        image:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=80",
        details:
          "Data science pipeline to predict patient readmission risk from clinical and demographic features.",
        problem:
          "Hospitals need early indicators for post-discharge follow-up planning.",
        application:
          "Supports care teams with risk-based intervention and resource allocation.",
        techStack: "Python, Logistic Regression, SHAP, Jupyter",
        outcome: "Enables proactive care decisions and better readmission management.",
      },
    ],
  },
  {
    slug: "blockchain",
    domain: "Blockchain",
    shortCode: "BLOCKCHAIN DOMAIN",
    summary: "Tamper-resistant systems with immutable records, transparent verification, and secure consensus.",
    projects: [
      {
        title: "Blockchain Powered Digital Certificate Authentication System",
        image:
          "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1400&q=80",
        details:
          "Decentralized certificate hash storage and instant authenticity verification for institutions and recruiters.",
        problem:
          "Certificate forgery and manual verification delays affect recruitment and admissions.",
        application:
          "Used by universities and HR teams for real-time certificate authenticity checks.",
        techStack: "Solidity, Ethereum, IPFS, React, Web3.js",
        outcome: "Eliminates fake-document acceptance and reduces verification cycles.",
      },
      {
        title: "Blockchain Online Voting System",
        image:
          "https://images.unsplash.com/photo-1550565118-3a14e8d0386f?auto=format&fit=crop&w=1400&q=80",
        details:
          "Secure voting workflow with transparent vote recording and tamper-evident ledger validation.",
        problem:
          "Traditional digital voting systems can raise trust concerns around manipulation and auditability.",
        application:
          "Student council, cooperative body, and small-governance election workflows.",
        techStack: "Solidity, Smart Contracts, MetaMask, React",
        outcome: "Improves trust through transparent and immutable vote logs.",
      },
      {
        title: "Blockchain Supply Chain Traceability System",
        image:
          "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
        details:
          "Product lifecycle tracking with immutable checkpoints for manufacturing, transit, and delivery audit logs.",
        problem:
          "Supply chains lack transparent provenance, increasing counterfeit and compliance risk.",
        application:
          "Track-and-trace system for pharma, electronics, and food logistics.",
        techStack: "Hyperledger Fabric, Node.js, CouchDB",
        outcome: "Strengthens provenance confidence and audit readiness.",
      },
    ],
  },
];

export const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Computer Science Student",
    rating: 4.9,
    avatar: "https://images.unsplash.com/photo-1607346256330-dee7af15f7c5?auto=format&fit=crop&w=200&q=80",
    text: "My final-year project looked like a real product portfolio and helped me in placements.",
  },
  {
    name: "Arjun",
    role: "MCA Student",
    rating: 4.7,
    avatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80",
    text: "Great support on architecture, report writing, and presentation flow.",
  },
  {
    name: "Mahesh",
    role: "Data Science Student",
    rating: 5.0,
    avatar: "https://images.unsplash.com/photo-1628157588553-5eeea00af15c?auto=format&fit=crop&w=200&q=80",
    text: "They helped me create a clean ML portfolio with strong visual storytelling.",
  },
  {
    name: "Sneha Kumari",
    role: "BCA Student",
    rating: 4.6,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    text: "The complete package made submission and viva much easier.",
  },
  {
    name: "Neha",
    role: "Electronics Student",
    rating: 4.8,
    avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=200&q=80",
    text: "IoT mentoring and demo preparation were exactly what I needed.",
  },
  {
    name: "Karthik Iyer",
    role: "Information Technology Student",
    rating: 4.9,
    avatar: "https://images.unsplash.com/photo-1615109398623-88346a601842?auto=format&fit=crop&w=200&q=80",
    text: "The guidance on project architecture and final demo flow made my review presentation very smooth.",
  },
];
