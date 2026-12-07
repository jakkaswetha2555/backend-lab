# Backend Lab

A collection of JavaScript and Node.js mini-projects developed to strengthen backend programming fundamentals through practical command-line applications.

**Started:** 07 December 2026  
**Technology:** JavaScript, Node.js  
**Repository:** Backend Lab

## Projects

### 1. Expense Tracker CLI

A command-line expense management application built using JavaScript and Node.js. It helps users manage expenses, track spending patterns, and monitor their monthly budgets.

**Features**
- Add new expenses with user details.
- Display all expense records.
- View expenses belonging to a particular user.
- Search expenses by title or description.
- Filter expenses by category, payment mode, date, and amount range.
- Generate expense reports.
- Calculate total, average, highest, and lowest expenses.
- Manage monthly budgets.

**Concepts Used**
- JavaScript arrays and objects
- Arrays of objects
- Array methods (`find`, `filter`, `reduce`, `push`)
- Functions and loops
- Conditional statements
- Command-line arguments
- Type conversion and validation

**Current Limitation:** Expense records are stored in memory and reset when the program exits. Persistent storage will be implemented in a future version.

### 2. StudySprint CLI

A beginner-friendly command-line task management application designed to help students organize study activities and track their learning progress.

**Features**
- Add study tasks with subject, description, and planned hours.
- Display completed and pending tasks.
- Search tasks by subject or task name.
- Filter tasks by all, completed, and pending status.
- Generate study progress reports.
- Calculate total planned study hours.
- Calculate task completion percentage.
- Classify performance based on completion percentage.

**Concepts Used**
- JavaScript data types and variables
- Objects and arrays
- Functions
- Array methods (`filter`)
- Loops and conditional statements
- Command-line arguments
- Type conversion
- Basic data processing

**Current Limitation:** Tasks are stored in memory and reset when the program exits. Persistent storage is planned for a future version.

## Repository Structure

Each mini-application is maintained in its own folder to keep the repository organized and make it easier to develop additional projects.

```text
backend-lab/
│
├── expense-tracker/
│   ├── expenses.js
│   └── README.md
│
├── study-sprint/
│   ├── tasks.js
│   └── README.md
│
└── README.md
```

## Getting Started

Make sure Node.js is installed on your system.

Navigate to the respective project directory and execute the JavaScript files using Node.js.

**StudySprint CLI**

```bash
node tasks.js add "Operating Systems" "Study processes" 2
node tasks.js list
node tasks.js report
```

**Expense Tracker CLI**

```bash
node expenses.js list
node expenses.js add 101 "College Lunch" 120 Food UPI 2026-12-07 "Lunch with friends"
node expenses.js report 101
```

## Project Development

| Date | Development |
|---|---|
| 07-12-2026 | Expense Tracker CLI and StudySprint CLI development |

## Learning Objectives

This repository focuses on developing practical programming skills through small, independent applications.

- Strengthening JavaScript fundamentals.
- Understanding data structures and array manipulation.
- Working with command-line interfaces using Node.js.
- Developing problem-solving and logical thinking.
- Implementing validation and handling basic edge cases.
- Gradually progressing towards backend development.

## Future Improvements

- Implement persistent data storage using JSON files.
- Introduce file handling and CRUD operations.
- Improve input validation and error handling.
- Explore modular programming.
- Integrate databases.
- Build more backend-oriented mini-applications.

---

**Backend Lab — Learn, Build, Experiment, Improve.**
