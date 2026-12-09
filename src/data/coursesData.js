const reactModules = [
  {
    number: "R1",
    title: "JavaScript Essentials And Advanced",
    duration: "20 Hours | ~20 Days",
    pacing: "Weeks 1-4",
    points: [
      'Sessions 1-3: Client-side vs server-side JS; <script> & browser/VS Code Live Server setup; var/let/const; primitive vs reference types; operators; truthy/falsy & ternary conditions (alert("Welcome to your Bio-Link App!"), userName/followers profile demo, verified badge logic).',
      "Sessions 4-7: Loops (for, while, do-while, for-of, forEach); functions (declaration, expression, arrow, createButton(label, color)); DOM selection (getElementById, querySelector, innerHTML, style) & DOM events (onclick, onchange, addEventListener dynamic link card).",
      "Sessions 8-11: Arrays (push, pop, splice); nested objects (links array); JSON.stringify()/JSON.parse(); localStorage persistence; ES6 (template literals, destructuring, spread/rest) & async JS (callbacks, Promises, async/await).",
      "Sessions 12-18: Fetch API (GET/POST, JSON parsing, jsonplaceholder.typicode.com/users, Network tab); modular JS (export/import, utils.js); JS classes & OOP (UserProfile); error handling (try/catch/finally, custom Error + AI stack trace explanation); array methods (map, filter, reduce, find, some, every + AI one-liner tips); event delegation (X remove card) & DevTools debugging.",
      "Sessions 19-21: Architecture planning; manual QA & bug polish (null values, double adds, URL validation).",
    ],
    projects: [
      'Mini Project 7 (2-3 hrs integrated): "Interactive Social Bio Link Builder" (add/edit/delete links, localStorage, light/dark mode toggle).',
    ],
  },
  {
    number: "R2",
    title: "React - Fundamentals",
    duration: "14 Hours | ~14 Days",
    pacing: "Weeks 4-7",
    points: [
      'Sessions 1-4: Virtual DOM & component setup (create-react-app / Vite); JSX syntax & function vs class components ("Hello {username}"); Props (default props, prop types, reusable Card component) & useState hook (counter app).',
      "Sessions 5-8: Event handling (onClick, onChange, onSubmit form capturing user data); lists with map() & conditional rendering (dynamic product list); useEffect lifecycle/API fetch on mount & useRef with controlled forms (focus input after submit).",
      "Sessions 9-14: React Router (BrowserRouter, Routes, NavLink for Home/About/Contact); Context API + useContext (dark/light theme toggle); Axios GET/POST; error handling (try/catch error message); npm run build & Netlify deployment.",
    ],
    projects: [
      'Mini Project: "React Portfolio Builder" (with Copilot component structure suggestions).',
    ],
  },
  {
    number: "R3",
    title: "React Advanced (Hooks, Firebase, Redux)",
    duration: "20 Hours | ~20 Days",
    pacing: "Weeks 7-11",
    points: [
      "Sessions 1-6: Scalability, avoiding prop drilling & redundant API logic; Custom Hooks (useFetchData() with loading spinner & error state); useReducer (counter & To-Do add/edit/delete switch actions) & useMemo/useCallback performance comparison on large lists.",
      "Sessions 7-13: Context API + useReducer & memoization (ThemeContext & Auth context); Firebase setup & .env.local keys; Firebase Auth (sign-up, login, onAuthStateChanged(), logout & navbar greeting) & Firestore CRUD + real-time onSnapshot() updates.",
      "Sessions 14-20: Redux (store, action, reducer, dispatch, useSelector, useDispatch, DevTools); Redux Thunk async actions with Firebase; Formik + Yup form validation; .env.local dev/prod config.",
    ],
    projects: [
      'Mini Project: "Task Manager App" deployed on Firebase Hosting / Netlify (with Copilot & ChatGPT README).',
    ],
  },
  {
    number: "R4",
    title: "GraphQL & Next.js",
    duration: "10 Hours | ~10 Days",
    pacing: "Weeks 11-13",
    points: [
      "Sessions 1-5: GraphQL vs REST (Schema, Query, Mutation, Resolver); Apollo Client (@apollo/client, graphql, ApolloProvider); useQuery (User Directory with loading/error/data); useMutation with optimistic UI & GraphQL schema/introspection in GraphiQL/Apollo Sandbox.",
      "Sessions 6-10: Next.js vs CRA (SSR vs CSR); /pages routing & dynamic [id].js routes; getStaticProps/getServerSideProps/getStaticPaths; Firebase/NextAuth auth & protected routes.",
    ],
    projects: [
      'Mini Project: "AI-Powered Blog Platform" (Next.js + GraphQL + Auth + OpenAI article summaries).',
    ],
  },
  {
    number: "R5",
    title: "AI Tools for Front-End Developers",
    duration: "6 Hours | ~6 Days",
    pacing: "Weeks 13-14",
    points: [
      "Sessions 1-3: Generative AI in web design, prompt engineering & ethics; ChatGPT & GitHub Copilot in VS Code for debugging, refactoring & component optimization; Figma AI & Uizard text-to-design wireframes & design-to-code handoff.",
      "Sessions 4-6: AI image/asset generation (Adobe Firefly / Leonardo.ai, optimization & tone); AI SEO meta titles/keywords/alt text in <head>.",
    ],
    projects: ['Mini Project: "AI-Generated Landing Page".'],
  },
  {
    number: "R6",
    title: "Capstone & React-to-Backend Project Integration",
    duration: "10 Hours | ~10 Days",
    pacing: "Weeks 15-16",
    status: "Capstone",
    points: [
      "Integrate the React JS end-of-course application with the Java or Python course backend.",
    ],
  },
];

export const courses = [
  {
    id: "java",
    number: "01",
    shortName: "Java + React JS",
    name: "Java - Full Stack Career Program (With React JS)",
    subtitle:
      "A structured, project-led lecture flow from Java fundamentals, Advanced Multithreading & DSA to cloud-ready microservices.",
    duration: "201 Hours = 121h Java + 80h React JS | ~40 Weeks / ~201 Days",
    icon: "coffee",
    highlights: [
      "Core Tracks: Core Java, Advanced Multithreading, Advanced DSA, JDBC & MongoDB, Servlets/JSP, Hibernate, Design Patterns, Spring & Spring Boot, AI & Microservices, plus the 80-hour React JS track.",
      "React JS Track: JavaScript Essentials, React Fundamentals, React Advanced, GraphQL & Next.js, AI Tools for Front-End Developers, and a React-to-backend integration capstone.",
      "Hands-On Demos & Mini Projects: Digital Wallet Console App, Smart Expense Tracker, Campus Connect Portal (Servlet-JSP & Spring Boot editions), Event Manager with Hibernate, Concurrent Route & Autocomplete Search Engine, and React JS projects.",
      "6-Hour Distributed Capstone: Campus Connect Distributed Platform using Spring Boot, Eureka, Spring Cloud Gateway, OpenFeign, JWT, Resilience4j, RabbitMQ/Kafka, and Docker.",
    ],
    modules: [
      {
        number: "1",
        title: "Java - Core Java",
        duration: "18 Hours",
        status: "Core",
        points: [
          "Sessions 1-5: JDK/JRE/JVM & setup; Data Types & Operators; Conditional Statements (if/switch); Loops (for/while/do-while); Single & Multi-dimensional Arrays.",
          "Sessions 6-11: OOP Concepts; Classes/Objects/Methods; Constructors & Overloading; Inheritance (super/this); Polymorphism; Encapsulation & Abstraction.",
          "Sessions 12-18: String Handling (String, StringBuilder, StringBuffer); Exception Handling (Basics & Custom Exceptions); File I/O; Collections Framework (ArrayList, HashSet, HashMap, LinkedHashMap); Threads & Runnable.",
        ],
        projects: [
          'Mini Project 4: "Digital Wallet Console App" (Account registration/login, balance check, add/spend funds, transaction history).',
        ],
      },
      {
        number: "1A",
        title: "Java - Advanced Multithreading, Concurrency & JVM Internals",
        duration: "8 Hours",
        status: "NEW",
        points: [
          "Session 1: Java Memory Model (JMM), volatile, synchronized, Deadlocks, Livelocks & Thread Dump analysis.",
          "Session 2: ReentrantLock, ReadWriteLock, StampedLock, Semaphore, CountDownLatch, CyclicBarrier, Phaser.",
          "Session 3: ExecutorService, ThreadPoolExecutor tuning, Callable, Future & ForkJoinPool.",
          "Session 4: CAS, AtomicInteger/Long/Reference, LongAdder, ConcurrentHashMap, CopyOnWriteArrayList, BlockingQueue.",
          "Session 5: CompletableFuture async pipelines & Java 21 Virtual Threads (Project Loom).",
        ],
      },
      {
        number: "1B",
        title: "Java - Data Structures & Algorithms (Advanced DSA)",
        duration: "18 Hours",
        status: "NEW",
        points: [
          "Sessions 1-5: Big-O Complexity & Bit Manipulation; Two Pointers, Sliding Window & Prefix Sums; HashMap Internals & KMP/Rabin-Karp; Recursion & Backtracking (N-Queens, Sudoku); Binary Search on Answer & Sorting.",
          "Sessions 6-10: Linked Lists & O(1) LRU/LFU Cache; Monotonic Stacks & Deques; Binary Trees (DFS/BFS, LCA); BST, AVL & Red-Black Trees; Heaps & PriorityQueue.",
          "Sessions 11-14: Tries & Disjoint Set Union (DSU); Graph Traversals, Topological Sort & Cycle Detection; Dijkstra, Bellman-Ford, Floyd-Warshall & MST; Dynamic Programming (Knapsack, LCS, Edit Distance).",
        ],
        projects: [
          'Session 15 Capstone: "Concurrent Route & Autocomplete Search Engine" (Trie + Dijkstra + ConcurrentHashMap LRU Cache + JUnit 5 benchmark).',
        ],
      },
      {
        number: "2",
        title: "Java - RDBMS & Database Programming with JDBC",
        duration: "6 Hours",
        status: "Core",
        points: [
          "JDBC architecture; MySQL connector setup; Statement vs PreparedStatement (SQL injection prevention); ResultSet pagination/sorting; Transactions & Batch Processing; try-with-resources & Metadata.",
        ],
        projects: [
          'Mini Project 5: "Smart Expense Tracker" (Console app with login, expense CRUD, monthly category report & AI budgeting tips).',
        ],
      },
      {
        number: "2A",
        title: "Java - NoSQL Database Programming with MongoDB",
        duration: "4 Hours",
        status: "Revised",
        points: [
          "NoSQL & BSON/JSON fundamentals; MongoDB Atlas/Compass/mongosh; CRUD & aggregation; MongoDB Java Sync Driver; Document modelling (embedding vs referencing) & indexes.",
        ],
      },
      {
        number: "3",
        title: "Java - Web Technologies (Servlets & JSP)",
        duration: "12 Hours",
        status: "Core",
        points: [
          "Client-Server & HTTP architecture; Servlet lifecycle & web.xml; HttpServlet (doGet/doPost); ServletConfig/ServletContext; Redirects & Forwards; Session Tracking (Cookies, HttpSession); JSP basics/EL/Action Tags; MVC with Servlet & JSP; Form validation; JDBC with Servlets.",
        ],
        projects: ['Mini Project 9: "Campus Connect Portal (Servlet-JSP Version)".'],
      },
      {
        number: "4",
        title: "Java - Hibernate Framework",
        duration: "5 Hours",
        status: "Core",
        points: [
          "ORM & Hibernate architecture (SessionFactory, Session, Transaction); Entity mapping annotations; Relationships (@OneToMany, @ManyToOne, @JoinColumn); HQL & Criteria API basics; Spring Boot integration & 1st/2nd Level Cache.",
        ],
        projects: ['Mini Project 11: "Event Manager with Hibernate".'],
      },
      {
        number: "5",
        title: "Java - Software Design Patterns & Project",
        duration: "10 Hours",
        status: "Core",
        points: [
          "Singleton, Factory, DAO & MVC patterns; MVC + DAO login flow; Session security; Bootstrap/Admin template integration; File/Image upload & download; JavaMail SMTP; Email OTP 2-step verification; Razorpay/Stripe payment integration; AJAX & Fetch API; CI/CD deployment to Render/AWS.",
        ],
      },
      {
        number: "6",
        title: "Java - Spring Framework",
        duration: "7 Hours",
        status: "Core",
        points: [
          "Spring architecture; IoC & Dependency Injection; XML bean config & scopes; Annotation config (@Component, @Autowired, @Configuration, @Bean); JdbcTemplate; Spring MVC (DispatcherServlet); Spring MVC Event Management module.",
        ],
      },
      {
        number: "7",
        title: "Java - Spring Boot",
        duration: "5 Hours",
        status: "Core",
        points: [
          "Spring Boot auto-configuration & embedded Tomcat; REST APIs (@RestController); Spring Data JPA; Spring Security (Basic Auth) & validation (@Valid); Postman testing & CORS.",
        ],
        projects: [
          'Mini Project 10: "Campus Connect Portal (Spring Boot Edition)" with React & Axios.',
        ],
      },
      {
        number: "8",
        title: "Java - Spring Web Services & AI Integration",
        duration: "6 Hours",
        status: "Core",
        points: [
          "OpenAI, Google Vertex AI & Hugging Face APIs in Java; HttpClient & Jackson JSON parsing; OpenAI integration with Spring Boot & FastAPI comparison; Chatbot with LangChain4J (Ask CampusBot).",
        ],
      },
      {
        number: "9",
        title: "Java - Distributed Systems with Spring Boot & Spring Cloud",
        duration: "30 Hours: 24h Technical + 6h Capstone",
        status: "Expanded",
        points: [
          "Microservices decomposition & bounded contexts; API contracts; Independent Spring Boot services; OpenFeign clients; Eureka Service Discovery; Spring Cloud Gateway; Spring Cloud Config; Sync vs Async communication; Database-per-Service; Saga pattern; Resilience4j Circuit Breakers; Client-side Load Balancing; Retry/Timeout policies; RabbitMQ/Kafka messaging; JWT Resource Server security; Structured logs & Actuator/Prometheus/Grafana metrics; Distributed Tracing (OpenTelemetry); Microservices testing (MockMvc, Testcontainers); Multi-stage Docker builds; CI/CD & Production Hardening.",
        ],
        projects: [
          'Capstone Project (6 Hours): "Campus Connect Distributed Platform" (User, Event & Recommendation services + Eureka + Gateway + OpenFeign + JWT + Kafka/RabbitMQ + Docker).',
        ],
      },
      ...reactModules,
    ],
  },
  {
    id: "python",
    number: "02",
    shortName: "Python + React JS",
    name: "Python - Full Stack Career Program (With React JS & Agentic AI)",
    subtitle: "Courses: Python, Advanced DSA, Django, REST APIs, Agentic AI & React JS.",
    duration: "168 Hours = 88h Python/AI + 80h React JS | ~34 Weeks / ~168 Days",
    icon: "code",
    highlights: [
      "Complete Full-Stack + AI Roadmap: Core & Advanced Python, Advanced DSA, Django MVT, Django REST Framework, FastAPI, Agentic AI, and the 80-hour React JS track.",
      "Real-Time Practical Scenarios: Every session includes hands-on examples (shopping cart, cab fare estimator, ATM PIN retry, invoice calculator, clinic portal, support-ticket analytics).",
      "3 Major Python/AI Capstones: High-Performance Route & Search Engine (DSA), Doctor Finder Clinic Portal (Django), and Agentic AI Doctor/Appointment Assistant.",
      "React JS Projects: React Portfolio Builder, Task Manager App, AI-Powered Blog Platform, AI-Generated Landing Page, and React-to-backend integration capstone.",
    ],
    modules: [
      {
        number: "1",
        title: "Python - Fundamentals of python language",
        duration: "12 Sessions | 12 Hours",
        status: "",
        points: [
          "Python & VS Code setup; Variables & Data Types; Input/Output & Typecasting; Conditionals (if/elif/else); for & while loops + patterns; break/continue/pass; Strings & slicing; Lists; Tuples; Dictionaries; Functions & Lambda (map, filter, reduce).",
        ],
      },
      {
        number: "2",
        title: "Python - Collections, functions and Modules in Python",
        duration: "14 Sessions | 12 Hours",
        status: "",
        points: [
          "List deep dive & iteration patterns; List transformations (round, sorted, zip); Tuples advanced; Nested dictionaries & list-to-dict conversion; Character/word frequency analytics; Positional/keyword/default arguments; Custom modules & packages (__init__.py); math & random modules; Nested list comprehensions & dynamic nested dictionaries.",
        ],
      },
      {
        number: "3",
        title: "Python - Advance python programming",
        duration: "11 Sessions | 10 Hours",
        status: "",
        points: [
          "File handling (r, w, a) & cursor control (tell, seek); Exception handling & custom exceptions; OOP (Classes/Objects, Inheritance, Polymorphism); Regex (re module); Tkinter GUI basics; MySQL database connectivity (pymysql).",
        ],
      },
      {
        number: "4",
        title: "Python - Data Structures & Algorithms (Advanced DSA)",
        duration: "16 Sessions | 16 Hours",
        status: "NEW",
        points: [
          "Complexity & Bit Manipulation; Two Pointers & Sliding Window; Hashing internals & collision resolution; Recursion & Backtracking; Binary Search on Answer & Sorting; Linked Lists & O(1) LRU Cache; Monotonic Stacks; Deques & Sliding Window Maximum; Binary Trees; BST & Self-Balancing Trees; Heaps (heapq); Tries & DSU; Graph Traversals & Topological Sort; Dijkstra, Bellman-Ford, Floyd-Warshall & MST; Dynamic Programming.",
        ],
        projects: [
          'Session 16 Capstone: "High-Performance Route & Search Engine" (Trie + Dijkstra + O(1) LRU Cache + Big-O benchmark).',
        ],
      },
      {
        number: "5",
        title: "Python - DB and Python Framework (Django)",
        duration: "20 Sessions | 20 Hours",
        status: "",
        points: [
          "Django MVT architecture & setup; Apps/Settings/URL routing; Templates (base.html) & static files; Models & MySQL migrations; Django Admin customization; Forms & ModelForm; User Authentication; SMTP HTML emails; Forgot Password + OTP sessions; Media files & profile upload; Full CRUD & AJAX/Fetch CRUD; ORM QuerySet deep dive (select_related, prefetch_related, Q); Role-based access & permissions; Google Social Login/Mailgun/Twilio integrations; Payment Gateway (Stripe/PayPal/Paytm); Google Maps & Geocoding API; GitHub & PythonAnywhere deployment.",
        ],
        projects: [
          'Session 20 Capstone: "Doctor Finder Project" (Live deployed Clinic Appointment Portal).',
        ],
      },
      {
        number: "6",
        title: "Django REST Framework (REST API Development)",
        duration: "6 Sessions | 6 Hours",
        status: "",
        points: [
          "REST, DRF & FastAPI setup; Serializers vs Pydantic models & CRUD APIs; ModelViewSet, Routers & Pagination; Token/Session/JWT Authentication & Permissions; Third-party APIs & FastAPI AI Microservices; API Versioning (v1/v2) & PythonAnywhere deployment.",
        ],
      },
      {
        number: "7",
        title: "Agentic AI with Python",
        duration: "12 Sessions | 12 Hours",
        status: "",
        points: [
          "Generative AI vs Agentic AI (Goal -> Reason -> Act -> Observe -> Respond); Prompt Engineering & JSON outputs; Gemini & OpenAI APIs; Tool/Function Calling; Building a Python AI Agent loop; LangChain & LangGraph workflows; RAG Basics (Embeddings, FAISS/Chroma); Short-term & Long-term Agent Memory; Multi-Agent Planner/Executor/Reviewer patterns; Exposing Agents via FastAPI (/agent/chat); Guardrails & Hallucination Evaluation.",
        ],
        projects: [
          'Session 12 Capstone: "Agentic AI Assistant with Python" (RAG + Memory + Tool Calling + FastAPI + Guardrails).',
        ],
      },
      ...reactModules,
    ],
  },
  {
    id: "testing",
    number: "03",
    shortName: "QA & Automation Testing",
    name: "Full Stack QA & Automation Testing",
    subtitle:
      "Paced for a 4-Month Schedule (~5 Days/Week) Across Manual QA, SQL, Core Python, Selenium, Playwright, Appium, Git/CI, JMeter & Capstone.",
    duration: "4 Months / 80 Total Training Days (16 Weeks)",
    icon: "scan",
    highlights: [
      "4-Month Structured Schedule (80 Days): ~5 days/week step-by-step progression from Manual QA & SQL to Python, Selenium, Playwright, Appium, Git/CI, and JMeter.",
      "Hands-On Lab in Every Session: Practical exercises in Jira bug logging, SQL data validation, POM framework building, Trace Viewer debugging, and mobile device execution.",
      "AI-Assisted QA Workflows: Covers AI prompts for requirement review, edge-case test generation, SQL query checks, and locator/selector assistance.",
    ],
    modules: [
      {
        number: "1",
        title: "Manual Testing & Agile QA Fundamentals",
        duration: "12 Days",
        pacing: "Weeks 1-3",
        points: [
          "SDLC models & QA vs QC; STLC & Requirement Traceability Matrix (RTM); Test Design Techniques (EP, BVA, Decision Table, State Transition); Writing Test Scenarios & Test Cases; Testing Levels & Types (Smoke, Sanity, Regression, UAT); Defect Life Cycle & Jira Bug Reporting; Agile/Scrum & QA Metrics; AI Tools for Manual Testing.",
        ],
      },
      {
        number: "2",
        title: "SQL & Database Testing for QA",
        duration: "7 Days",
        pacing: "Weeks 3-4",
        points: [
          "RDBMS & Essential SQL Queries (SELECT, WHERE, GROUP BY, HAVING); Joins (INNER, LEFT, RIGHT); Subqueries & Data Integrity Validation; Views, Constraints & AI-Assisted SQL checks.",
        ],
      },
      {
        number: "3",
        title: "Core Python Programming for Automation",
        duration: "16 Days",
        pacing: "Weeks 5-8",
        points: [
          "Python setup & venv; I/O, Type Casting & Operators; Conditionals & Loops; Strings & Text Validation; Lists, Tuples, Sets & Dictionaries; Functions, Modules & Packages; File/JSON Handling & Exception Handling; OOP for QA.",
        ],
      },
      {
        number: "4",
        title: "Web Automation with Selenium WebDriver",
        duration: "13 Days",
        pacing: "Weeks 9-10",
        points: [
          "Selenium 4 W3C WebDriver & Browser Setup; Locator Strategies & Dynamic XPath/CSS Selectors; Synchronization (WebDriverWait, Fluent Wait) & Web Elements; Alerts, Frames, Windows & User Actions; pytest Framework; Data-Driven Tests & Page Object Model (POM).",
        ],
      },
      {
        number: "5",
        title: "Modern Web Automation with Playwright",
        duration: "14 Days",
        pacing: "Weeks 11-13",
        points: [
          "Playwright Architecture & Isolated Browser Contexts; Auto-Waiting & User-Facing Locators (get_by_role, get_by_label, get_by_test_id); Web-First expect Assertions; Forms, Frames & Popups; Network Interception, Mocking & Auth Storage State; Codegen, Trace Viewer & Debugging; pytest-playwright POM Structure & AI Aids.",
        ],
      },
      {
        number: "6",
        title: "Mobile Automation Testing with Appium",
        duration: "13 Days",
        pacing: "Weeks 13-15",
        points: [
          "Native/Hybrid/Mobile Web QA & Appium Architecture; SDK/Emulator Setup & Mobile Element Locators; Driver Commands; Gestures (Tap, Scroll, Swipe, Drag) & Mobile Components; Synchronization Waits; Mobile Page Objects & Device Execution.",
        ],
      },
      {
        number: "7",
        title: "CI/CD, Git, Performance Basics (JMeter) & Capstone",
        duration: "5 Days",
        pacing: "Weeks 15-16",
        points: [
          "Git & GitHub Basics (init, branch, commit, push, .gitignore); Simple CI Pipeline Setup for automated test runs; Performance Testing Basics with JMeter (Thread Groups, HTTP Samplers, Listeners); End-to-End QA Capstone Project & Summary Report.",
        ],
      },
    ],
  },
];
