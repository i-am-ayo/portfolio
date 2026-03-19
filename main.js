// =====================
// Data
// =====================
const projectsData = [
  {
    id: 1,
    title: 'CampusMart Connect',
    description: 'A comprehensive college marketplace platform designed for students to buy, sell, and exchange textbooks, electronics, and other essentials. Features secure transactions, user verification, and campus-specific delivery options.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
    tags: ['React', 'Node.js', 'MongoDB', 'Marketplace'],
    liveUrl: 'https://campusmart-connect.vercel.app',
    githubUrl: 'https://github.com/i-am-ayo/campusmart-connect'
  },
  {
    id: 2,
    title: 'Portfolio v2.0',
    description: 'Modern portfolio website showcasing advanced development skills with AI assistant integration, dynamic content management, and responsive design. Features real-time chat, project showcase, and professional testimonials.',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'AI'],
    liveUrl: 'https://portfolio-nu-nine-ypfiybi9t0.vercel.app',
    githubUrl: 'https://github.com/i-am-ayo/portfolio-v2'
  },
  {
    id: 3,
    title: 'PRISM Photo Gallery',
    description: 'A sophisticated photo gallery management system for professional photographers. Features private client galleries, secure admin dashboard, and elegant photo presentation with password-protected access for client work.',
    image: 'https://images.unsplash.com/photo-1542744174918-6ca262d73ec7?w=600&h=400&fit=crop',
    tags: ['React', 'Node.js', 'MongoDB', 'Auth'],
    liveUrl: 'https://prism-photo-gallery.vercel.app',
    githubUrl: 'https://github.com/i-am-ayo/prism-photo-gallery'
  },
  {
    id: 4,
    title: 'MK ArtPrint',
    description: 'Premium e-commerce platform for custom clothing and printing services in Côte d\'Ivoire. Features product catalog, custom design uploads, shopping cart, and admin panel for order management.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
    tags: ['Next.js', 'Stripe', 'MongoDB', 'E-commerce'],
    liveUrl: 'https://mk-artprint.vercel.app',
    githubUrl: 'https://github.com/i-am-ayo/mk-artprint'
  },
  {
    id: 5,
    title: 'ChinaEduLink Agency',
    description: 'Educational consultancy platform connecting international students with academic opportunities in China. Features comprehensive program listings, application tracking, and student support services.',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&h=400&fit=crop',
    tags: ['React', 'Node.js', 'Express', 'Education'],
    liveUrl: 'https://chinaedulink.vercel.app',
    githubUrl: 'https://github.com/i-am-ayo/chinaedulink'
  },
  {
    id: 6,
    title: 'TaskFlow Pro',
    description: 'Advanced task management application with team collaboration, real-time updates, and intelligent project tracking. Features Kanban boards, Gantt charts, and automated workflows.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
    tags: ['Vue.js', 'Firebase', 'Tailwind CSS', 'PWA'],
    liveUrl: 'https://taskflow-pro.vercel.app',
    githubUrl: 'https://github.com/i-am-ayo/taskflow-pro'
  },
  {
    id: 7,
    title: 'WeatherFlow Dashboard',
    description: 'Real-time weather monitoring dashboard with advanced analytics, predictive forecasting, and interactive maps. Features location-based alerts and historical data visualization.',
    image: 'https://images.unsplash.com/photo-1592210454359-90d3d80b3d54?w=600&h=400&fit=crop',
    tags: ['JavaScript', 'Chart.js', 'Weather API', 'Maps'],
    liveUrl: 'https://weatherflow-dashboard.vercel.app',
    githubUrl: 'https://github.com/i-am-ayo/weatherflow-dashboard'
  },
  {
    id: 8,
    title: 'CyberShield Pro',
    description: 'Comprehensive cybersecurity toolkit featuring vulnerability scanning, password management, and security analytics dashboard for enterprise security monitoring.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
    tags: ['Python', 'React', 'Security', 'Analytics'],
    liveUrl: 'https://cybershield-pro.vercel.app',
    githubUrl: 'https://github.com/i-am-ayo/cybershield-pro'
  },
  {
    id: 9,
    title: 'AI Content Generator',
    description: 'Multi-purpose AI content creation platform supporting text, image, and code generation. Features custom templates, batch processing, and API integration.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    tags: ['Next.js', 'OpenAI', 'Tailwind CSS', 'AI'],
    liveUrl: 'https://ai-content-generator.vercel.app',
    githubUrl: 'https://github.com/i-am-ayo/ai-content-generator'
  },
  {
    id: 10,
    title: 'Landing Page',
    description: 'Modern, responsive landing page template with optimized performance, SEO best practices, and conversion-focused design elements.',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
    tags: ['HTML', 'CSS', 'JavaScript', 'SEO'],
    liveUrl: 'https://landing-page-template.vercel.app',
    githubUrl: 'https://github.com/i-am-ayo/landing-page-template'
  }
];

const designData = [
  { id: 1, title: 'Brand Identity System', category: 'branding', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=400&fit=crop' },
  { id: 2, title: 'Social Campaign', category: 'social', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=400&fit=crop' },
  { id: 3, title: 'Mobile App UI', category: 'ui', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=400&fit=crop' },
  { id: 4, title: 'Logo Collection', category: 'branding', image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=400&fit=crop' },
  { id: 5, title: 'Instagram Templates', category: 'social', image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=400&fit=crop' },
  { id: 6, title: 'Dashboard Design', category: 'ui', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop' },
  { id: 7, title: 'Business Cards', category: 'branding', image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=400&h=400&fit=crop' },
  { id: 8, title: 'Landing Page', category: 'ui', image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=400&fit=crop' }
];

const articlesData = [
  {
    id: 1,
    title: '10 Websites Every Developer Should Know',
    excerpt: 'Essential resources that will boost your productivity and skills as a developer.',
    category: 'Resources',
    date: 'Dec 15, 2024',
    readTime: '5 min',
    content: `
# 10 Websites Every Developer Should Know

As developers, we're always looking for tools and resources that can make our lives easier and boost our productivity. Here are 10 essential websites every developer should have bookmarked:

## 1. GitHub
The obvious choice, but indispensable. GitHub is not just for code hosting - it's a learning platform where you can discover projects, collaborate with other developers, and contribute to open source.

## 2. Stack Overflow
The go-to resource for when you're stuck on a coding problem. With millions of questions and answers, chances are someone has already solved your issue.

## 3. MDN Web Docs
Mozilla's documentation is the most comprehensive resource for web technologies. Whether you're learning HTML, CSS, or JavaScript, MDN has you covered.

## 4. Dev.to
A community platform where developers share knowledge, write tutorials, and discuss programming topics. Great for staying updated with industry trends.

## 5. CSS-Tricks
Despite the name, CSS-Tricks covers much more than just CSS. You'll find articles on JavaScript, accessibility, and web development best practices.

## 6. freeCodeCamp
Offers free coding courses and certifications. Their curriculum is comprehensive and perfect for beginners and experienced developers looking to learn new technologies.

## 7. CodePen
An online code editor and social development environment. Perfect for testing ideas, sharing code snippets, and discovering new techniques.

## 8. npm Registry
The official package registry for Node.js. Essential for managing dependencies in your JavaScript projects.

## 9. Can I Use
A valuable resource for checking browser compatibility of web features. Essential for making informed decisions about which technologies to use.

## 10. W3Schools
While some developers criticize it for being basic, W3Schools is excellent for quick references and learning fundamental concepts.

These websites will help you stay productive, solve problems faster, and continuously improve your skills as a developer.
    `.trim()
  },
  {
    id: 2,
    title: 'Getting Started with Cybersecurity',
    excerpt: 'A beginner-friendly guide to understanding and practicing cybersecurity.',
    category: 'Security',
    date: 'Dec 10, 2024',
    readTime: '8 min',
    content: `
# Getting Started with Cybersecurity

Cybersecurity is one of the most in-demand fields in tech today. Whether you're a developer looking to secure your applications or considering a career in cybersecurity, this guide will help you get started.

## What is Cybersecurity?

Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks. These attacks are usually aimed at accessing, changing, or destroying sensitive information, extorting money from users, or interrupting normal business processes.

## Key Areas of Cybersecurity

### 1. Network Security
Protecting computer networks from intruders, attackers, and malware.

### 2. Application Security
Keeping software and devices free of threats. This involves finding and fixing security vulnerabilities in applications.

### 3. Information Security
Protecting the integrity and privacy of data, both in storage and in transit.

### 4. Operational Security
The processes and decisions for handling and protecting data assets.

### 5. Disaster Recovery
Continuing business operations in the event of a disaster or data breach.

## Getting Started Steps

### Step 1: Learn the Basics
Start with understanding fundamental concepts like:
- Common attack vectors (phishing, malware, ransomware)
- Basic encryption principles
- Network protocols and security
- Authentication and authorization

### Step 2: Get Hands-On Experience
Set up a home lab and practice with tools like:
- Wireshark for network analysis
- Metasploit for penetration testing
- Nmap for network scanning
- Burp Suite for web application testing

### Step 3: Get Certified
Consider certifications like:
- CompTIA Security+
- Certified Ethical Hacker (CEH)
- CISSP for advanced security professionals

### Step 4: Stay Updated
Follow security blogs, join security communities, and participate in bug bounty programs.

## Essential Tools for Beginners

1. **Kali Linux** - A Linux distribution packed with security tools
2. **Wireshark** - Network protocol analyzer
3. **Nmap** - Network scanner
4. **John the Ripper** - Password cracking tool
5. **SQLMap** - SQL injection testing tool

Remember, cybersecurity is a field that requires continuous learning. Start with the basics, practice regularly, and always stay curious about new threats and defense mechanisms.
    `.trim()
  },
  {
    id: 3,
    title: 'Modern CSS Techniques in 2024',
    excerpt: 'Explore the latest CSS features that are changing how we build websites.',
    category: 'Frontend',
    date: 'Dec 5, 2024',
    readTime: '6 min',
    content: `
# Modern CSS Techniques in 2024

CSS has evolved significantly over the past few years. Let's explore the modern techniques that are changing how we build websites in 2024.

## 1. CSS Container Queries

Container queries allow you to style elements based on the size of their parent container, not the viewport. This is a game-changer for component-based design.

\`\`\`css
.card-container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
\`\`\`

## 2. CSS :has() Selector

The "parent selector" we've been waiting for! It allows you to select elements based on what they contain.

\`\`\`css
/* Style a form when it has an invalid input */
form:has(:invalid) {
  border: 2px solid red;
}

/* Style a card when it contains an image */
.card:has(img) {
  padding: 0;
}
\`\`\`

## 3. CSS Subgrid

Subgrid allows grid items to inherit the grid definition of their parent grid.

\`\`\`css
.parent-grid {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
}

.child-grid {
  display: grid;
  grid-template-columns: subgrid;
  /* Now this child spans the parent's columns */
}
\`\`\`

## 4. Modern CSS Units

New units that make responsive design easier:

\`\`\`css
/* Viewport units relative to the container */
.small-text {
  font-size: 2cqw; /* 2% of container width */
  font-size: 2cqh; /* 2% of container height */
}

/* Dynamic viewport units */
.hero {
  height: 100dvh; /* Actual viewport height on mobile */
}
\`\`\`

## 5. CSS Layers

Control the specificity of your CSS without using !important.

\`\`\`css
@layer reset, base, components, utilities;

@layer reset {
  /* Low specificity reset styles */
}

@layer utilities {
  /* High specificity utility classes */
}
\`\`\`

## 6. Scroll-Driven Animations

Create animations that respond to scroll position without JavaScript.

\`\`\`css
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.hero {
  animation: fade-in linear;
  animation-timeline: scroll();
}
\`\`\`

## 7. CSS Nesting

Write nested CSS just like in preprocessors.

\`\`\`css
.card {
  padding: 1rem;
  
  & .title {
    font-size: 1.5rem;
    
    & .highlight {
      color: var(--accent);
    }
  }
}
\`\`\`

## 8. Modern Color Functions

New ways to manipulate colors in CSS.

\`\`\`css
.button {
  background: oklch(70% 0.2 250);
  color: color-mix(in oklch, white 20%, var(--accent));
}
\`\`\`

These techniques are making CSS more powerful and expressive than ever before. Start incorporating them into your projects to write more maintainable and efficient CSS.
    `.trim()
  },
  {
    id: 4,
    title: 'JavaScript Performance Optimization Tips',
    excerpt: 'Learn how to make your JavaScript applications faster and more efficient.',
    category: 'JavaScript',
    date: 'Nov 28, 2024',
    readTime: '7 min',
    content: `
# JavaScript Performance Optimization Tips

Performance is crucial for web applications. Here are proven techniques to optimize your JavaScript code.

## 1. Bundle Optimization

### Tree Shaking
Remove unused code from your bundles:

\`\`\`javascript
// Instead of importing everything
import * as lodash from 'lodash';

// Import only what you need
import { debounce } from 'lodash';
\`\`\`

### Code Splitting
Split your code into smaller chunks:

\`\`\`javascript
// Dynamic imports
const module = await import('./heavy-module.js');
\`\`\`

## 2. Memory Management

### Avoid Memory Leaks
\`\`\`javascript
// Bad - creates closure
function createHandler() {
  let largeObject = new Array(1000000);
  return function() {
    console.log(largeObject.length);
  };
}

// Good - clean up references
function createHandler() {
  let largeObject = new Array(1000000);
  return function() {
    console.log(largeObject.length);
    largeObject = null; // Clean up
  };
}
\`\`\`

### Use WeakMap and WeakSet
\`\`\`javascript
const weakMap = new WeakMap();
// Automatically garbage collected when keys are removed
\`\`\`

## 3. DOM Manipulation Optimization

### Batch DOM Updates
\`\`\`javascript
// Bad - multiple reflows
element.style.width = '100px';
element.style.height = '100px';
element.style.color = 'red';

// Good - single reflow
element.style.cssText = 'width: 100px; height: 100px; color: red';
\`\`\`

### Use DocumentFragment
\`\`\`javascript
const fragment = document.createDocumentFragment();
for (let i = 0; i < 1000; i++) {
  const div = document.createElement('div');
  fragment.appendChild(div);
}
container.appendChild(fragment); // Single append operation
\`\`\`

## 4. Async Operations

### Use Web Workers
\`\`\`javascript
// main.js
const worker = new Worker('worker.js');
worker.postMessage({ data: largeData });

// worker.js
self.onmessage = function(e) {
  const result = heavyComputation(e.data);
  postMessage(result);
};
\`\`\`

### Optimize Promises
\`\`\`javascript
// Bad - sequential
const result1 = await fetch(url1);
const result2 = await fetch(url2);

// Good - parallel
const [result1, result2] = await Promise.all([
  fetch(url1),
  fetch(url2)
]);
\`\`\`

## 5. Algorithm Optimization

### Use Efficient Data Structures
\`\`\`javascript
// For frequent lookups, use Map or Set instead of Array
const map = new Map();
map.set('key', value);
const value = map.get('key'); // O(1) lookup
\`\`\`

### Memoization
\`\`\`javascript
const memoize = (fn) => {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};
\`\`\`

## 6. Monitoring and Profiling

### Use Performance API
\`\`\`javascript
const start = performance.now();
// ... code to measure
const end = performance.now();
console.log(\`Execution time: \${end - start}ms\`);
\`\`\`

### Monitor Memory Usage
\`\`\`javascript
setInterval(() => {
  const memory = performance.memory;
  console.log(\`Used: \${memory.usedJSHeapSize / 1024 / 1024}MB\`);
}, 5000);
\`\`\`

Apply these techniques to create faster, more efficient JavaScript applications that provide better user experiences.
    `.trim()
  },
  {
    id: 5,
    title: 'Building RESTful APIs with Node.js',
    excerpt: 'A comprehensive guide to creating scalable and maintainable REST APIs.',
    category: 'Backend',
    date: 'Nov 20, 2024',
    readTime: '9 min',
    content: `
# Building RESTful APIs with Node.js

RESTful APIs are the backbone of modern web applications. This guide will help you build scalable and maintainable APIs using Node.js.

## What is a RESTful API?

REST (Representational State Transfer) is an architectural style for designing networked applications. A RESTful API uses HTTP methods to perform CRUD operations on resources.

## Core Principles

### 1. Use HTTP Methods Appropriately
- **GET**: Retrieve resources
- **POST**: Create new resources
- **PUT**: Update existing resources
- **DELETE**: Remove resources
- **PATCH**: Partial updates

### 2. Use Resource-Based URLs
\`\`\`
// Good
GET /api/users
GET /api/users/123
POST /api/users
PUT /api/users/123
DELETE /api/users/123

// Bad
GET /api/getAllUsers
POST /api/createUser
\`\`\`

### 3. Use Proper HTTP Status Codes
- **200**: Success
- **201**: Created
- **400**: Bad Request
- **401**: Unauthorized
- **404**: Not Found
- **500**: Internal Server Error

## Building a Basic API

### Setup with Express
\`\`\`javascript
const express = require('express');
const app = express();

app.use(express.json()); // Parse JSON bodies

// Routes
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
\`\`\`

### Advanced Structure

#### Route Organization
\`\`\`javascript
// routes/users.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUser);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
\`\`\`

#### Controller Pattern
\`\`\`javascript
// controllers/userController.js
const User = require('../models/User');

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({
      status: 'success',
      data: users
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};
\`\`\`

## Best Practices

### 1. Input Validation
\`\`\`javascript
const { body, validationResult } = require('express-validator');

app.post('/api/users', [
  body('email').isEmail().normalizeEmail(),
  body('name').isLength({ min: 3 }).trim()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Proceed with creation
});
\`\`\`

### 2. Error Handling Middleware
\`\`\`javascript
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message
  });
};

app.use(errorHandler);
\`\`\`

### 3. Rate Limiting
\`\`\`javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests
});

app.use('/api/', limiter);
\`\`\`

### 4. Authentication & Authorization
\`\`\`javascript
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};
\`\`\`

## Documentation

### API Documentation with Swagger
\`\`\`javascript
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'User API',
      version: '1.0.0',
    },
  },
  apis: ['./routes/*.js'],
};

const specs = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
\`\`\`

## Testing

### Unit Testing with Jest
\`\`\`javascript
// tests/user.test.js
const request = require('supertest');
const app = require('../app');

describe('User API', () => {
  test('GET /api/users', async () => {
    const response = await request(app)
      .get('/api/users')
      .expect(200);
      
    expect(response.body.status).toBe('success');
  });
});
\`\`\`

Following these practices will help you build robust, scalable, and maintainable RESTful APIs with Node.js.
    `.trim()
  },
  {
    id: 6,
    title: 'Introduction to TypeScript',
    excerpt: 'Why TypeScript is becoming essential for modern JavaScript development.',
    category: 'TypeScript',
    date: 'Nov 15, 2024',
    readTime: '6 min',
    content: `
# Introduction to TypeScript

TypeScript is a statically typed superset of JavaScript that compiles to plain JavaScript. It's becoming increasingly essential for modern web development.

## Why Use TypeScript?

### 1. Type Safety
Catch errors at compile-time instead of runtime:

\`\`\`typescript
// JavaScript - error at runtime
function add(a, b) {
  return a + b;
}
add(5, "hello"); // "5hello" - unexpected result

// TypeScript - error at compile-time
function add(a: number, b: number): number {
  return a + b;
}
add(5, "hello"); // Compile-time error!
\`\`\`

### 2. Better IDE Support
Get autocompletion, refactoring, and better error detection.

### 3. Improved Code Documentation
Types serve as documentation for your code.

## Basic Types

### Primitive Types
\`\`\`typescript
let name: string = "John";
let age: number = 25;
let isActive: boolean = true;
let data: any = { /* anything */ };
let id: unknown = /* unknown type */;
let nothing: null = null;
let notDefined: undefined = undefined;
\`\`\`

### Arrays and Tuples
\`\`\`typescript
// Arrays
let numbers: number[] = [1, 2, 3];
let strings: Array<string> = ["a", "b", "c"];

// Tuples
let person: [string, number] = ["John", 25];
\`\`\`

### Objects
\`\`\`typescript
interface User {
  name: string;
  age: number;
  email?: string; // Optional
  readonly id: number; // Read-only
}

const user: User = {
  name: "John",
  age: 25,
  id: 1
};
\`\`\`

## Advanced Types

### Union Types
\`\`\`typescript
type Status = "pending" | "completed" | "failed";
let taskStatus: Status = "pending";
\`\`\`

### Intersection Types
\`\`\`typescript
interface Person {
  name: string;
}

interface Employee {
  id: number;
}

type EmployeePerson = Person & Employee;
\`\`\`

### Generics
\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}

const output = identity<string>("hello");
\`\`\`

## Classes and Interfaces

### Classes
\`\`\`typescript
class Animal {
  private name: string;
  
  constructor(name: string) {
    this.name = name;
  }
  
  protected makeSound(): void {
    console.log("Some sound");
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name);
  }
  
  public bark(): void {
    console.log(\`\${this.name} barks!\`);
    this.makeSound(); // Accessible because it's protected
  }
}
\`\`\`

### Interfaces
\`\`\`typescript
interface Shape {
  area(): number;
  perimeter(): number;
}

class Rectangle implements Shape {
  constructor(
    private width: number,
    private height: number
  ) {}
  
  area(): number {
    return this.width * this.height;
  }
  
  perimeter(): number {
    return 2 * (this.width + this.height);
  }
}
\`\`\`

## Working with APIs

### Fetch with Types
\`\`\`typescript
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

async function getPost(id: number): Promise<Post> {
  const response = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`);
  return response.json();
}
\`\`\`

### Axios with Types
\`\`\`typescript
import axios from 'axios';

interface User {
  id: number;
  name: string;
  email: string;
}

const api = axios.create({
  baseURL: 'https://api.example.com'
});

async function getUser(id: number): Promise<User> {
  const response = await api.get<User>(\`/users/\${id}\`);
  return response.data;
}
\`\`\`

## Configuring TypeScript

### tsconfig.json
\`\`\`json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
\`\`\`

## Migration Tips

### Gradual Adoption
1. Start with \`\`\`// @ts-check\`\`\` comments
2. Add JSDoc types
3. Rename files to \`.ts\`
4. Add proper TypeScript types

### Common Pitfalls
- Don't use \`any\` unless necessary
- Use interfaces over type aliases for objects
- Enable strict mode in tsconfig.json
- Use proper null checks

TypeScript significantly improves code quality and developer experience. Start using it in your projects to write more maintainable and error-free code.
    `.trim()
  }
];

const resourcesData = [
  {
    category: 'AI Tools',
    icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
    items: [
      { name: 'ChatGPT', description: 'AI assistant for coding & writing', url: 'https://chat.openai.com' },
      { name: 'Claude', description: 'Advanced AI for analysis', url: 'https://claude.ai' },
      { name: 'Midjourney', description: 'AI image generation', url: 'https://www.midjourney.com' }
    ]
  },
  {
    category: 'Dev Tools',
    icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>',
    items: [
      { name: 'VS Code', description: 'Powerful code editor', url: 'https://code.visualstudio.com' },
      { name: 'GitHub', description: 'Code hosting platform', url: 'https://github.com' },
      { name: 'Vercel', description: 'Deployment platform', url: 'https://vercel.com' }
    ]
  },
  {
    category: 'Design',
    icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>',
    items: [
      { name: 'Figma', description: 'Collaborative design', url: 'https://www.figma.com' },
      { name: 'Canva', description: 'Quick design tool', url: 'https://www.canva.com' },
      { name: 'Dribbble', description: 'Design inspiration', url: 'https://dribbble.com' }
    ]
  },
  {
    category: 'Learning',
    icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>',
    items: [
      { name: 'freeCodeCamp', description: 'Free coding courses', url: 'https://www.freecodecamp.org' },
      { name: 'Coursera', description: 'Online learning', url: 'https://www.coursera.org' },
      { name: 'MDN', description: 'Web documentation', url: 'https://developer.mozilla.org' }
    ]
  }
];

// AI Knowledge Base
const aiKnowledge = {
  'who is ayomide': 'Ayomide Balogun is a software engineer and graphic designer currently studying in China. He specializes in web development, UI/UX design, and is passionate about cybersecurity and open-source contributions.',
  'what projects': 'Ayomide has built various projects including e-commerce platforms, task management apps, AI content generators, weather dashboards, and cybersecurity tools. You can view his featured projects in the Projects section.',
  'technologies': 'Ayomide works with JavaScript, TypeScript, React, Next.js, Node.js, Python, Tailwind CSS, Figma, and various other modern technologies. He\'s always learning new tools and frameworks.',
  'experience': 'Ayomide has 3+ years of coding experience, built 15+ projects, and has worked with 8+ different technologies. He combines technical skills with creative design abilities.',
  'collaborate': 'You can collaborate with Ayomide by reaching out via email or scheduling a call through the contact section. He\'s open to freelance projects, open-source contributions, and creative collaborations.',
  'skills': 'His core skills include JavaScript, TypeScript, React, Next.js, Node.js, Python, Tailwind CSS, Figma, Photoshop, and Git. He also has experience with cybersecurity tools and practices.',
  'location': 'Ayomide is currently based in Beijing, China, where he is pursuing his degree while working on various tech projects.',
  'goals': 'Ayomide aims to bridge technology and creativity, build products that solve real problems, and contribute to the global developer community. He\'s particularly interested in AI, cybersecurity, and developer tools.',
  'education': 'Ayomide is currently pursuing his degree in Beijing, China. He combines his academic studies with practical project experience to stay at the forefront of technology.',
  'design work': 'Ayomide creates professional UI/UX designs, brand identities, and digital artwork. He uses tools like Figma, Photoshop, and combines design thinking with technical implementation.',
  'cybersecurity': 'Ayomide has experience with cybersecurity practices including vulnerability assessment, network security, and ethical hacking. He\'s built security tools and follows industry best practices.',
  'open source': 'Ayomide actively contributes to open-source projects and believes in the power of community-driven development. You can find his contributions on GitHub.',
  'contact info': 'You can reach Ayomide via email at balogunayomide45@gmail.com or schedule a call through the contact section. He\'s always open to discussing new opportunities.',
  'freelance': 'Ayomide is available for freelance projects in web development, UI/UX design, and cybersecurity. He delivers high-quality work with excellent communication.',
  'portfolio': 'This portfolio showcases Ayomide\'s best work in development, design, and creative projects. Each project demonstrates his skills and attention to detail.',
  'background': 'Ayomide started his journey in technology and design at a young age, combining creative skills with technical expertise. He\'s continuously learning and growing.',
  'services': 'Ayomide offers web development, UI/UX design, graphic design, cybersecurity consulting, and technical writing services.',
  'prism gallery': 'PRISM is a sophisticated photo gallery management system for professional photographers. It features private client galleries, secure admin dashboard, and password-protected access for client work.',
  'mk artprint': 'MK ArtPrint is a premium e-commerce platform for custom clothing and printing services in Côte d\'Ivoire. It includes product catalog, custom design uploads, shopping cart, and order management.',
  'chinaedulink': 'ChinaEduLink is an educational consultancy platform connecting international students with academic opportunities in China. It features program listings, application tracking, and student support services.',
  'hiring': 'If you\'re interested in hiring Ayomide, please reach out via email or schedule a call. He\'s available for full-time, part-time, and contract opportunities.',
  'remote work': 'Ayomide is experienced with remote work and can effectively collaborate with distributed teams. He\'s proficient with remote collaboration tools and practices.',
  'internship': 'Ayomide is open to internship opportunities that allow him to apply his skills while learning from experienced professionals in the industry.',
  'partnership': 'Ayomide is open to partnerships with companies, startups, or fellow developers on interesting projects. He believes in the power of collaboration.',
  'mentorship': 'Ayomide is happy to mentor aspiring developers and designers. He believes in sharing knowledge and helping others grow in their tech careers.',
  'consulting': 'Ayomide offers consulting services for web development projects, UI/UX design decisions, and cybersecurity implementations. He provides expert advice and practical solutions.',
  'coding bootcamp': 'Ayomide has experience equivalent to coding bootcamp training through self-learning and project-based learning. He understands the journey from beginner to professional developer.',
  'best practices': 'Ayomide follows industry best practices in code quality, security, performance, and user experience. He stays updated with the latest standards and conventions.',
  'frameworks': 'Ayomide works with modern frameworks including React, Next.js, Vue.js, Express, and Node.js. He chooses the right tool for each project\'s specific needs.',
  'databases': 'Ayomide has experience with MongoDB, PostgreSQL, and Firebase. He understands data modeling, optimization, and security considerations.',
  'apis': 'Ayomide has experience building and consuming REST APIs, GraphQL, and third-party integrations. He ensures secure and efficient data communication.',
  'testing': 'Ayomide implements comprehensive testing strategies including unit tests, integration tests, and user acceptance testing to ensure high-quality deliverables.',
  'deployment': 'Ayomide is experienced with deploying applications to Vercel, Netlify, AWS, and various hosting platforms. He understands CI/CD pipelines and production environments.',
  'performance': 'Ayomide optimizes applications for speed, efficiency, and user experience. He uses tools and techniques to monitor and improve application performance.',
  'accessibility': 'Ayomide ensures his applications are accessible to users with disabilities, following WCAG guidelines and implementing inclusive design practices.',
  'mobile development': 'Ayomide creates responsive designs and mobile-first applications that work seamlessly across all devices and screen sizes.',
  'problem solving': 'Ayomide excels at analyzing complex problems and developing elegant, efficient solutions. He approaches challenges systematically and creatively.',
  'team work': 'Ayomide collaborates effectively with cross-functional teams including designers, developers, project managers, and stakeholders.',
  'communication': 'Ayomide has strong communication skills and can clearly explain technical concepts to both technical and non-technical audiences.',
  'time management': 'Ayomide manages multiple projects efficiently while meeting deadlines and maintaining high quality standards.',
  'adaptability': 'Ayomide quickly adapts to new technologies, tools, and project requirements. He\'s a lifelong learner who embraces change.',
  'innovation': 'Ayomide brings innovative thinking to projects, finding creative solutions to complex problems and exploring new approaches.',
  'attention to detail': 'Ayomide is known for his meticulous attention to detail in both code and design, ensuring polished, professional results.',
  'client satisfaction': 'Ayomide prioritizes client satisfaction and maintains long-term relationships through excellent service and support.',
  'continuous learning': 'Ayomide is committed to continuous learning and professional development, staying current with industry trends and technologies.'
};

// =====================
// DOM Elements
// =====================
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mainContent = document.getElementById('main-content');
const sidebarLinks = document.querySelectorAll('.sidebar-link');
const projectsGrid = document.getElementById('projects-grid');
const designGrid = document.getElementById('design-grid');
const articlesGrid = document.getElementById('articles-grid');
const resourcesGrid = document.getElementById('resources-grid');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');
const sampleQuestions = document.querySelectorAll('.sample-question');
const designFilters = document.querySelectorAll('.design-filter');
const cmdPalette = document.getElementById('cmd-palette');
const cmdPaletteBtn = document.getElementById('cmd-palette-btn');
const cmdBackdrop = document.getElementById('cmd-backdrop');
const cmdInput = document.getElementById('cmd-input');

const cmdResults = document.getElementById('cmd-results');
const skillBars = document.querySelectorAll('.skill-bar');
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// =====================
// Sidebar Logic
// =====================
let isCollapsed = false;
let isMobileMenuOpen = false;

function toggleSidebar() {
  isCollapsed = !isCollapsed;
  
  // Update sidebar classes
  sidebar.classList.toggle('collapsed', isCollapsed);
  sidebar.classList.toggle('expanded', !isCollapsed);
  
  // Adjust main content margin
  if (mainContent) {
    mainContent.style.marginLeft = isCollapsed ? '72px' : '260px';
  }

  // Handle text elements - only affect navigation text, not music player
  const navTexts = sidebar.querySelectorAll('nav .sidebar-text');
  navTexts.forEach(text => {
    text.style.opacity = isCollapsed ? '0' : '1';
    text.style.width = isCollapsed ? '0' : 'auto';
    text.style.overflow = isCollapsed ? 'hidden' : 'visible';
    text.style.whiteSpace = isCollapsed ? 'nowrap' : 'normal';
  });

  // Handle logo text separately
  const logoText = sidebar.querySelector('.sidebar-logo .sidebar-text');
  if (logoText) {
    logoText.style.opacity = isCollapsed ? '0' : '1';
    logoText.style.width = isCollapsed ? '0' : 'auto';
    logoText.style.overflow = isCollapsed ? 'hidden' : 'visible';
  }

  // Handle theme button text
  const themeText = sidebar.querySelector('#theme-toggle .sidebar-text');
  if (themeText) {
    themeText.style.opacity = isCollapsed ? '0' : '1';
    themeText.style.width = isCollapsed ? '0' : 'auto';
    themeText.style.overflow = isCollapsed ? 'hidden' : 'visible';
  }

  // Rotate toggle button icon
  const toggleIcon = sidebarToggle.querySelector('svg');
  if (toggleIcon) {
    toggleIcon.style.transform = isCollapsed ? 'rotate(180deg)' : 'rotate(0deg)';
    toggleIcon.style.transition = 'transform 0.3s ease';
  }
}

function toggleMobileMenu() {
  isMobileMenuOpen = !isMobileMenuOpen;
  sidebar.classList.toggle('-translate-x-full', !isMobileMenuOpen);
}

if (sidebarToggle) sidebarToggle.addEventListener('click', toggleSidebar);
if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileMenu);

document.addEventListener('click', (e) => {
  if (
    isMobileMenuOpen &&
    !sidebar.contains(e.target) &&
    !mobileMenuBtn.contains(e.target)
  ) {
    isMobileMenuOpen = false;
    sidebar.classList.add('-translate-x-full');
  }
});

// =====================
// Theme Toggle
// =====================
function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

function getCurrentTheme() {
  return html.getAttribute('data-theme') || 'dark';
}

function toggleTheme() {
  const current = getCurrentTheme();
  const next = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  applyTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
  applyTheme('light');
} else {
  html.setAttribute('data-theme', 'dark');
}

if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

// =====================
// Command Palette
// =====================
const commands = [
  { name: 'Home', icon: '🏠', action: () => document.getElementById('home').scrollIntoView({ behavior: 'smooth' }) },
  { name: 'Projects', icon: '💻', action: () => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }) },
  { name: 'About Me', icon: '👤', action: () => document.getElementById('about').scrollIntoView({ behavior: 'smooth' }) },
  { name: 'Design Portfolio', icon: '🎨', action: () => document.getElementById('design').scrollIntoView({ behavior: 'smooth' }) },
  { name: 'Tech Tips', icon: '💡', action: () => document.getElementById('techtips').scrollIntoView({ behavior: 'smooth' }) },
  { name: 'AI Assistant', icon: '🤖', action: () => document.getElementById('ai-assistant').scrollIntoView({ behavior: 'smooth' }) },
  { name: 'Contact', icon: '✉️', action: () => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }) },
  { name: 'Download Resume', icon: '📄', action: () => alert('Resume download triggered!') },
  { name: 'GitHub Profile', icon: '🐙', action: () => window.open('https://github.com/ayomide', '_blank') },
  { name: 'Toggle Theme', icon: '🌓', action: toggleTheme },
];

function renderCommands(filter = '') {
  if (!cmdResults) return;

  const filtered = commands.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  cmdResults.innerHTML = filtered.map((cmd) => `
    <button class="cmd-item w-full text-left px-4 py-3 rounded-lg hover:bg-[var(--accent-muted)] flex items-center gap-3 transition-colors">
      <span class="text-lg">${cmd.icon}</span>
      <span class="text-[var(--fg-primary)]">${cmd.name}</span>
    </button>
  `).join('');

  document.querySelectorAll('.cmd-item').forEach((item, index) => {
    item.addEventListener('click', () => {
      filtered[index].action();
      cmdPalette.classList.add('hidden');
    });
  });
}

if (cmdPaletteBtn && cmdPalette && cmdInput && cmdBackdrop) {
  cmdPaletteBtn.addEventListener('click', () => {
    cmdPalette.classList.remove('hidden');
    cmdInput.value = '';
    renderCommands();
    cmdInput.focus();
  });

  cmdBackdrop.addEventListener('click', () => {
    cmdPalette.classList.add('hidden');
  });

  cmdInput.addEventListener('input', (e) => {
    renderCommands(e.target.value);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdPalette.classList.toggle('hidden');
      if (!cmdPalette.classList.contains('hidden')) {
        cmdInput.focus();
        renderCommands();
      }
    }
    if (e.key === 'Escape') {
      cmdPalette.classList.add('hidden');
    }
  });
}

// Active link handling
sidebarLinks.forEach(link => {
  link.addEventListener('click', () => {
    sidebarLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    if (window.innerWidth < 1024) {
      isMobileMenuOpen = false;
      sidebar.classList.add('-translate-x-full');
    }
  });
});

// =====================
// Render Functions
// =====================
function renderProjects() {
  if (!projectsGrid) return;
  projectsGrid.innerHTML = projectsData.map((project, index) => `
    <div class="reveal reveal-delay-${index + 1} project-card">
      <div class="h-48 overflow-hidden">
        <img src="${project.image}" alt="${project.title}" class="card-image w-full h-full object-cover" loading="lazy"/>
      </div>
      <div class="p-5">
        <h3 class="font-semibold text-lg mb-2">${project.title}</h3>
        <p class="text-[var(--fg-secondary)] text-sm mb-4">${project.description}</p>
        <div class="flex flex-wrap gap-2 mb-4">
          ${project.tags.map(tag => `<span class="tech-badge">${tag}</span>`).join('')}
        </div>
        <div class="flex gap-3">
          <a href="${project.githubUrl}" target="_blank" class="text-sm text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors flex items-center gap-1">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            Code
          </a>
          <a href="${project.liveUrl}" target="_blank" class="text-sm text-[var(--accent)] hover:underline flex items-center gap-1">
            Live Demo
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

function renderDesigns(filter = 'all') {
  if (!designGrid) return;
  const filtered = filter === 'all' ? designData : designData.filter(d => d.category === filter);
  designGrid.innerHTML = filtered.map((design, index) => `
    <div class="reveal reveal-delay-${(index % 4) + 1} group relative aspect-square rounded-xl overflow-hidden cursor-pointer" data-category="${design.category}">
      <img src="${design.image}" alt="${design.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy"/>
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <div>
          <p class="font-semibold">${design.title}</p>
          <p class="text-sm text-[var(--fg-muted)]">${design.category}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function renderArticles() {
  if (!articlesGrid) return;
  articlesGrid.innerHTML = articlesData.map((article, index) => `
    <div class="reveal reveal-delay-${index + 1} group">
      <article class="h-full bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden hover:border-[var(--accent)] transition-colors cursor-pointer" onclick="openArticle(${article.id})">
        <div class="p-6">
          <div class="flex items-center gap-3 mb-4">
            <span class="px-3 py-1 rounded-full bg-[var(--accent-muted)] text-[var(--accent)] text-xs font-medium">${article.category}</span>
            <span class="text-xs text-[var(--fg-muted)]">${article.readTime} read</span>
          </div>
          <h3 class="font-semibold text-lg mb-3 group-hover:text-[var(--accent)] transition-colors">${article.title}</h3>
          <p class="text-[var(--fg-secondary)] text-sm mb-4">${article.excerpt}</p>
          <p class="text-xs text-[var(--fg-muted)]">${article.date}</p>
        </div>
      </article>
    </div>
  `).join('');
}

function renderResources() {
  if (!resourcesGrid) return;
  resourcesGrid.innerHTML = resourcesData.map((category, index) => `
    <div class="reveal reveal-delay-${index + 1}">
      <div class="mb-4 flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg bg-[var(--accent-muted)] flex items-center justify-center text-[var(--accent)]">
          ${category.icon}
        </div>
        <h3 class="font-semibold">${category.category}</h3>
      </div>
      <div class="space-y-3">
        ${category.items.map(item => `
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="resource-card block group">
            <p class="font-medium group-hover:text-[var(--accent)] transition-colors">${item.name}</p>
            <p class="text-xs text-[var(--fg-muted)]">${item.description}</p>
          </a>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// =====================
// AI Chat Logic
// =====================
function findAnswer(question) {
  const lowerQuestion = question.toLowerCase();

  for (const [key, answer] of Object.entries(aiKnowledge)) {
    if (
      lowerQuestion.includes(key) ||
      key.split(' ').some(word => lowerQuestion.includes(word) && word.length > 3)
    ) {
      return answer;
    }
  }

  return "I don't have specific information about that, but I'd be happy to help you learn more about Ayomide's work, projects, or skills. Try asking about his projects, technologies he uses, or how to collaborate!";
}

function addMessage(content, isUser = false) {
  if (!chatMessages) return;
  const messageDiv = document.createElement('div');
  messageDiv.className = 'chat-message flex gap-3';

  if (isUser) {
    messageDiv.innerHTML = `
      <div class="ml-auto bg-[var(--accent)] text-[var(--bg-primary)] rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]">
        <p>${content}</p>
      </div>
    `;
  } else {
    messageDiv.innerHTML = `
      <div class="w-8 h-8 rounded-full bg-[var(--accent)] flex-shrink-0 flex items-center justify-center">
        <svg class="w-4 h-4 text-[var(--bg-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
      </div>
      <div class="bg-[var(--bg-elevated)] rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%]">
        <p class="text-[var(--fg-secondary)]">${content}</p>
      </div>
    `;
  }

  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
  if (!chatMessages) return;
  const typingDiv = document.createElement('div');
  typingDiv.className = 'chat-message flex gap-3 typing-message';
  typingDiv.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-[var(--accent)] flex-shrink-0 flex items-center justify-center">
      <svg class="w-4 h-4 text-[var(--bg-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    </div>
    <div class="bg-[var(--bg-elevated)] rounded-2xl rounded-tl-sm px-4 py-3">
      <div class="typing-indicator flex gap-1">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  `;
  chatMessages.appendChild(typingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
  if (!chatMessages) return;
  const typingMessage = chatMessages.querySelector('.typing-message');
  if (typingMessage) typingMessage.remove();
}

if (chatForm && chatInput) {
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const question = chatInput.value.trim();
    if (!question) return;

    addMessage(question, true);
    chatInput.value = '';

    showTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator();
      const answer = findAnswer(question);
      addMessage(answer);
    }, 1000 + Math.random() * 500);
  });
}

if (sampleQuestions.length) {
  sampleQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const question = btn.textContent.replace(/"/g, '').trim();
      if (!chatInput || !chatForm) return;
      chatInput.value = question;
      chatForm.dispatchEvent(new Event('submit'));
    });
  });
}

// =====================
// Design Filter
// =====================
if (designFilters.length) {
  designFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      designFilters.forEach(b => {
        b.classList.remove('bg-[var(--accent)]', 'text-[var(--bg-primary)]');
        b.classList.add('bg-[var(--bg-elevated)]', 'text-[var(--fg-secondary)]');
      });
      btn.classList.remove('bg-[var(--bg-elevated)]', 'text-[var(--fg-secondary)]');
      btn.classList.add('bg-[var(--accent)]', 'text-[var(--bg-primary)]');

      renderDesigns(btn.dataset.filter);
    });
  });
}

// =====================
// Scroll Reveal
// =====================
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

function observeElements() {
  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });
}

// Skill bar animation
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.transition = 'width 1s ease-out';
      entry.target.style.width = entry.target.dataset.width;
    }
  });
}, { threshold: 0.5 });

// =====================
// Initialize
// =====================
function init() {
  renderProjects();
  renderDesigns();
  renderArticles();
  renderResources();

  setTimeout(observeElements, 100);

  // Initialize sidebar state based on screen size
  if (window.innerWidth < 1024) {
    // Mobile: hide sidebar completely
    sidebar.classList.remove('expanded', 'collapsed');
    sidebar.classList.add('-translate-x-full');
    isCollapsed = false;
    if (mainContent) {
      mainContent.style.marginLeft = '0px';
    }
  } else {
    // Desktop: show sidebar expanded by default
    sidebar.classList.add('expanded');
    sidebar.classList.remove('collapsed', '-translate-x-full');
    isCollapsed = false;
    if (mainContent) {
      mainContent.style.marginLeft = '260px';
    }
  }

  skillBars.forEach(bar => skillObserver.observe(bar));
}

// Handle window resize
window.addEventListener('resize', () => {
  if (window.innerWidth < 1024) {
    // Mobile: ensure sidebar is hidden
    sidebar.classList.remove('expanded', 'collapsed');
    sidebar.classList.add('-translate-x-full');
    if (mainContent) {
      mainContent.style.marginLeft = '0px';
    }
  } else {
    // Desktop: restore last state
    if (isCollapsed) {
      sidebar.classList.add('collapsed');
      sidebar.classList.remove('expanded', '-translate-x-full');
      if (mainContent) {
        mainContent.style.marginLeft = '72px';
      }
    } else {
      sidebar.classList.add('expanded');
      sidebar.classList.remove('collapsed', '-translate-x-full');
      if (mainContent) {
        mainContent.style.marginLeft = '260px';
      }
    }
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

setTimeout(observeElements, 200);

// =====================
// Meeting Scheduler
// =====================
function openMeetingScheduler(event) {
  if (event) event.preventDefault();
  const modal = document.getElementById('meeting-scheduler');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeMeetingScheduler() {
  const modal = document.getElementById('meeting-scheduler');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    // Reset form
    const form = document.getElementById('meeting-form');
    if (form) form.reset();
  }
}

function showSuccessToast() {
  const toast = document.getElementById('success-toast');
  if (toast) {
    toast.style.transform = 'translateY(0)';
    setTimeout(() => {
      toast.style.transform = 'translateY(100%)';
    }, 3000);
  }
}

function sendMeetingRequest(formData) {
  // Create email content
  const emailContent = `
Meeting Request from Portfolio Website

================================
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
================================

Pre-included Message:
"Hi Ayomide, I'm interested in discussing a potential project with you. I'd love to schedule a call to explore how we can work together. Please let me know your availability."

Additional Details:
${formData.message || 'No additional details provided'}

================================
Sent from: ${window.location.href}
Date: ${new Date().toLocaleString()}
  `.trim();

  // Create mailto link
  const subject = encodeURIComponent('Meeting Request - ' + formData.name);
  const body = encodeURIComponent(emailContent);
  const mailtoLink = `mailto:balogunayomide45@gmail.com?subject=${subject}&body=${body}`;
  
  // Open email client
  window.location.href = mailtoLink;
  
  // Show success message and close modal
  setTimeout(() => {
    showSuccessToast();
    closeMeetingScheduler();
  }, 500);
}

// Handle meeting form submission
const meetingForm = document.getElementById('meeting-form');
if (meetingForm) {
  meetingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
      name: document.getElementById('meeting-name').value,
      email: document.getElementById('meeting-email').value,
      phone: document.getElementById('meeting-phone').value,
      message: document.getElementById('meeting-message').value
    };
    
    // Validate required fields
    if (!formData.name || !formData.email) {
      alert('Please fill in all required fields.');
      return;
    }
    
    // Send the meeting request
    sendMeetingRequest(formData);
  });
}

// Handle escape key to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMeetingScheduler();
    closeArticleModal();
  }
});

// =====================
// Article Modal
// =====================
function openArticle(articleId) {
  const article = articlesData.find(a => a.id === articleId);
  if (!article) return;

  const modal = document.getElementById('article-modal');
  const titleEl = document.getElementById('article-title');
  const categoryEl = document.getElementById('article-category');
  const dateEl = document.getElementById('article-date');
  const readTimeEl = document.getElementById('article-read-time');
  const contentEl = document.getElementById('article-content');

  if (modal && titleEl && categoryEl && dateEl && readTimeEl && contentEl) {
    titleEl.textContent = article.title;
    categoryEl.textContent = article.category;
    dateEl.textContent = article.date;
    readTimeEl.textContent = article.readTime;
    
    // Convert markdown-like content to HTML
    const htmlContent = convertMarkdownToHtml(article.content);
    contentEl.innerHTML = htmlContent;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeArticleModal() {
  const modal = document.getElementById('article-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

function convertMarkdownToHtml(markdown) {
  return markdown
    // Headers
    .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mb-4 text-[var(--fg-primary)]">$1</h1>')
    .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-semibold mb-3 text-[var(--fg-primary)]">$1</h2>')
    .replace(/^### (.*$)/gim, '<h3 class="text-xl font-semibold mb-2 text-[var(--fg-primary)]">$1</h3>')
    // Bold
    .replace(/\*\*(.*)\*\*/gim, '<strong class="font-semibold">$1</strong>')
    // Italic
    .replace(/\*(.*)\*/gim, '<em class="italic">$1</em>')
    // Code blocks
    .replace(/```(\w+)?\n([\s\S]*?)```/gim, '<pre class="bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg p-4 overflow-x-auto mb-4"><code class="text-sm text-[var(--fg-primary)]">$2</code></pre>')
    // Inline code
    .replace(/`([^`]+)`/gim, '<code class="bg-[var(--bg-elevated)] px-2 py-1 rounded text-sm text-[var(--accent)]">$1</code>')
    // Lists
    .replace(/^\d\. (.*)$/gim, '<li class="ml-4 mb-1 list-decimal">$1</li>')
    .replace(/^- (.*)$/gim, '<li class="ml-4 mb-1 list-disc">$1</li>')
    // Line breaks
    .replace(/\n\n/gim, '</p><p class="mb-4 text-[var(--fg-secondary)] leading-relaxed">')
    // Wrap in paragraphs
    .replace(/^(?!<[h|l|p|<])(.+)$/gim, '<p class="mb-4 text-[var(--fg-secondary)] leading-relaxed">$2</p>')
    // Clean up any double paragraphs
    .replace(/<p class="mb-4 text-\[var\(--fg-secondary\)\] leading-relaxed"><p class="mb-4 text-\[var\(--fg-secondary\)\] leading-relaxed">/gim, '<p class="mb-4 text-[var(--fg-secondary)] leading-relaxed">')
    .replace(/<\/p><\/p>/gim, '</p>');
}

// View All Articles functionality
function viewAllArticles() {
  // Show all articles instead of just 3
  const allArticlesSection = document.createElement('div');
  allArticlesSection.className = 'py-24 bg-[var(--bg-secondary)]';
  allArticlesSection.innerHTML = `
    <div class="container mx-auto px-6 lg:px-12">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-6">All Articles</h2>
        <p class="text-[var(--fg-secondary)] text-lg max-w-2xl mx-auto">
          Browse through all our tech tips and tutorials.
        </p>
      </div>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6" id="all-articles-grid">
        <!-- All articles will be rendered here -->
      </div>
    </div>
  `;
  
  // Insert after current tech tips section
  const techTipsSection = document.getElementById('techtips');
  if (techTipsSection) {
    techTipsSection.parentNode.insertBefore(allArticlesSection, techTipsSection.nextSibling);
    
    // Render all articles
    const allArticlesGrid = document.getElementById('all-articles-grid');
    if (allArticlesGrid) {
      allArticlesGrid.innerHTML = articlesData.map((article) => `
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden hover:border-[var(--accent)] transition-colors cursor-pointer" onclick="openArticle(${article.id})">
          <div class="p-6">
            <div class="flex items-center gap-3 mb-4">
              <span class="px-3 py-1 rounded-full bg-[var(--accent-muted)] text-[var(--accent)] text-xs font-medium">${article.category}</span>
              <span class="text-xs text-[var(--fg-muted)]">${article.readTime} read</span>
            </div>
            <h3 class="font-semibold text-lg mb-3 hover:text-[var(--accent)] transition-colors">${article.title}</h3>
            <p class="text-[var(--fg-secondary)] text-sm mb-4">${article.excerpt}</p>
            <p class="text-xs text-[var(--fg-muted)]">${article.date}</p>
          </div>
        </div>
      `).join('');
    }
    
    // Scroll to the new section
    allArticlesSection.scrollIntoView({ behavior: 'smooth' });
  }
}

