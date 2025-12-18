# Low Level Design Learning Repository

A comprehensive TypeScript-based learning repository covering Object-Oriented Programming, Design Principles, UML, Design Patterns, and LLD Interview Questions.

## 📁 Project Structure

```
low_level_design/
├── node_modules/                    # Shared dependencies for all projects
├── oop_fundamental/                 # OOP Concepts (9 topics)
│   ├── abstraction/
│   ├── aggregation/
│   ├── association/
│   ├── classes_and_objects/
│   ├── composition/
│   ├── encapsulation/
│   ├── enums/
│   ├── inheritance/
│   ├── interfaces/
│   └── polymorphism/
├── design_principles/               # Design Principles (10 principles)
│   ├── dry.ts
│   ├── kiss.ts
│   ├── yagni.ts
│   ├── law_of_demeter.ts
│   ├── srp.ts (Single Responsibility)
│   ├── ocp.ts (Open/Closed)
│   ├── lsp.ts (Liskov Substitution)
│   ├── isp.ts (Interface Segregation)
│   ├── dip.ts (Dependency Inversion)
│   └── solid_summary.md
├── uml/                             # UML Diagrams (5 types)
│   ├── class_diagram.md
│   ├── use_case_diagram.md
│   ├── sequence_diagram.md
│   ├── activity_diagram.md
│   └── state_machine_diagram.md
├── design_patterns_creational/      # Creational Patterns (5 patterns)
│   ├── singleton.ts
│   ├── factory_method.ts
│   ├── abstract_factory.ts
│   ├── builder.ts
│   └── prototype.ts
├── design_patterns_structural/      # Structural Patterns (7 patterns)
│   ├── adapter.ts
│   ├── facade.ts
│   ├── decorator.ts
│   ├── composite.ts
│   ├── proxy.ts
│   ├── bridge.ts
│   └── flyweight.ts
├── design_patterns_behavioral/      # Behavioral Patterns (10 patterns)
│   ├── iterator.ts
│   ├── observer.ts
│   ├── strategy.ts
│   ├── command.ts
│   ├── state.ts
│   ├── template_method.ts
│   ├── visitor.ts
│   ├── mediator.ts
│   ├── memento.ts
│   └── chain_of_responsibility.ts
├── lld_interview_tips/              # Interview Guidance
│   └── how_to_answer_lld_question.md
├── lld_questions_easy/              # Easy LLD Questions (5 problems)
│   ├── tic_tac_toe.ts
│   ├── snake_and_ladder.ts
│   ├── lru_cache.ts
│   ├── parking_lot.ts
│   └── task_management.ts
├── lld_questions_medium/            # Medium LLD Questions (15 problems)
│   ├── stack_overflow.ts
│   ├── atm.ts
│   ├── logging_framework.ts
│   ├── pub_sub.ts
│   ├── elevator.ts
│   └── ... (10 more)
├── lld_questions_hard/              # Hard LLD Questions (13 problems)
│   ├── spotify.ts
│   ├── amazon.ts
│   ├── linkedin.ts
│   ├── uber.ts
│   └── ... (9 more)
├── package.json
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository (if using git) or navigate to the project directory:
```bash
cd low_level_design
```

2. Install dependencies (already done, but if needed):
```bash
npm install
```

This will install TypeScript and other shared dependencies in the root `node_modules` directory, which all subprojects will use.

## 🔨 Building TypeScript Files

### Build all projects:
```bash
npm run build:all
```

### Build specific sections:
```bash
npm run build:oop           # Build all OOP fundamentals
npm run build:principles    # Build design principles
npm run build:creational    # Build creational patterns
npm run build:structural    # Build structural patterns
npm run build:behavioral    # Build behavioral patterns
npm run build:easy          # Build easy LLD questions
npm run build:medium        # Build medium LLD questions
npm run build:hard          # Build hard LLD questions
```

### Build individual project:
```bash
# Example: Build singleton pattern
tsc -p design_patterns_creational

# Example: Build parking lot
tsc -p lld_questions_easy
```

### Clean compiled files:
```bash
npm run clean
```

## 📝 .gitignore Configuration

Each folder has its own `.gitignore` file that ignores:
- `dist/` - Compiled JavaScript files
- `*.js` - Individual JavaScript files
- `*.js.map` - Source map files

The root `.gitignore` ignores:
- `node_modules/` - Shared dependencies
- `dist/` - Compiled files
- `*.log` - Log files
- `.env` - Environment files

## 📚 Learning Path

### 1. **OOP Fundamentals** (Start here)
   - Classes & Objects
   - Interfaces
   - Inheritance
   - Polymorphism
   - Abstraction
   - Encapsulation
   - Aggregation
   - Composition
   - Association

### 2. **Design Principles**
   - DRY, KISS, YAGNI
   - Law of Demeter
   - SOLID Principles

### 3. **UML Diagrams**
   - Class Diagram
   - Sequence Diagram
   - Use Case Diagram
   - Activity Diagram
   - State Machine Diagram

### 4. **Design Patterns**
   - **Creational**: Singleton, Factory, Builder, etc.
   - **Structural**: Adapter, Decorator, Proxy, etc.
   - **Behavioral**: Observer, Strategy, Command, etc.

### 5. **LLD Interview Questions**
   - Start with Easy problems
   - Progress to Medium
   - Challenge yourself with Hard problems

## 💡 Usage Tips

1. **Study the code examples**: Each file contains detailed comments and multiple examples
2. **Run the code**: Compile and execute to see patterns in action
3. **Modify and experiment**: Change the code to understand concepts better
4. **Follow the learning path**: Start from fundamentals and progress systematically

## 🎯 Progress Tracking

- [ ] Object Oriented Programming (9 topics)
- [ ] Design Principles (10 principles)
- [ ] UML Diagrams (5 types)
- [ ] Creational Patterns (5 patterns)
- [ ] Structural Patterns (7 patterns)
- [ ] Behavioral Patterns (10 patterns)
- [ ] Easy LLD Questions (5 problems)
- [ ] Medium LLD Questions (15 problems)
- [ ] Hard LLD Questions (13 problems)

**Total: 80 topics**

## 🤝 Contributing

Feel free to add more examples, improve documentation, or add new LLD problems.

## 📖 Resources

- [Refactoring Guru - Design Patterns](https://refactoring.guru/design-patterns)
- [SOLID Principles](https://www.digitalocean.com/community/conceptual_articles/s-o-l-i-d-the-first-five-principles-of-object-oriented-design)
- [UML Diagrams](https://www.uml-diagrams.org/)

## 📄 License

ISC

---

**Happy Learning! 🚀**
