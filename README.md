# DI Architecture Demo

> A comprehensive demonstration of Dependency Injection (DI) patterns and Clean Architecture principles inspired by enterprise-level React applications.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2-61dafb.svg)](https://reactjs.org/)
[![Jest](https://img.shields.io/badge/Jest-29.7-C21325.svg)](https://jestjs.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

🚀 **Live Demo**: [Open in Browser](http://localhost:5173) (after running `pnpm dev`)

---

## 📖 Overview

This project showcases advanced architectural patterns used in production-grade React applications. It demonstrates:

- **Dependency Injection Pattern** using a custom `di()` function
- **Feature-Sliced Design** for scalable code organization
- **Clean Architecture** with clear separation of concerns
- **Comprehensive Testing** using testing utilities from real-world applications
- **Type-Safe Development** with full TypeScript support

This demo is based on patterns used in the **Gradeo monorepo**, a large-scale educational platform managing complex marking, grading, and assessment systems.

---

## ✨ Features

### 🎯 Counter Feature

- Interactive counter with increment, decrement, and reset operations
- Demonstrates state management with DI
- Full test coverage with React Testing Library

### 👤 User Profile Feature

- Async data loading simulation
- Loading states and error handling
- Type-safe user data management

### 🔧 Advanced Patterns

- **Dependency Injection**: Easy to test and modify
- **Layer Separation**: Model → Entity → App
- **Props Propagation Testing**: Verify data flow through components
- **Mock Substitution**: Replace dependencies in tests

---

## 🏗️ Architecture

```
src/
├── util/
│   ├── di/
│   │   └── logic.ts              # Core DI functions
│   └── test/
│       ├── injectPropsToHook.tsx # DI testing utility
│       ├── genTestHook.tsx       # Hook testing wrapper
│       ├── genPropsPropagate.ts  # Test prop generator
│       └── checkPropsPropagate.tsx # Props tracking utility
├── features/
│   ├── counter/
│   │   ├── model/
│   │   │   ├── types.ts          # TypeScript interfaces
│   │   │   ├── index.feature.ts  # Business logic
│   │   │   └── index.feature.spec.ts # Feature tests
│   │   └── ui/
│   │       ├── index.tsx         # DI Entity definition
│   │       ├── index.app.tsx     # Dependency wiring
│   │       ├── CounterLayout.tsx # UI component
│   │       ├── index.spec.tsx    # Entity tests
│   │       └── CounterLayout.spec.tsx # Component tests
│   └── userProfile/
│       ├── model/                # Same structure as counter
│       └── ui/
├── App.tsx                       # Main application
└── main.tsx                      # Entry point
```

### 📚 Layer Breakdown

1. **Model Layer** (`model/index.feature.ts`)

   - Contains business logic and state management
   - Pure functions and custom hooks
   - Independent of UI concerns

2. **Entity Layer** (`ui/index.tsx`)

   - Defines component structure with DI
   - Connects Model and UI layers
   - Declares dependencies as function parameters

3. **App Layer** (`ui/index.app.tsx`)
   - Wires real dependencies together
   - Creates production-ready components
   - Single source of truth for dependency configuration

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: 20+ (recommended)
- **pnpm**: 9+ (package manager)

### Installation

```bash
# Clone the repository
git clone https://github.com/alexmarutyan96/di-architecture-demo.git
cd di-architecture-demo

# Install dependencies
pnpm install
```

### Development

```bash
# Start development server
pnpm dev

# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Generate coverage report
pnpm test:coverage

# Build for production
pnpm build

# Preview production build
pnpm preview
```

---

## 🧪 Testing

The project includes **32 comprehensive tests** covering:

- ✅ **Feature Logic**: Business logic and state management
- ✅ **UI Components**: Layout and interaction testing
- ✅ **DI Integration**: Dependency injection flow
- ✅ **Props Propagation**: Data flow verification
- ✅ **Core Utilities**: DI functions (di, diSubstitute, condsReplace)

### Test Utilities

```typescript
// Testing with injected dependencies
import { injectPropsToHook } from "./util/test/injectPropsToHook";

const TestComponent = injectPropsToHook<useCounterInterface>((useCounter) =>
  diSubstitute(CounterEntityDI, [condsReplace(useCounterFeature, useCounter)])
);

render(<TestComponent inject={{ count: 42, increment: jest.fn() }} />);
```

---

## 💡 Key Concepts

### Dependency Injection with `di()`

```typescript
export const CounterEntityDI = di(
  ({
    useCounter, // ← Injected dependency
    CounterLayout, // ← Injected component
  }) =>
    function CounterEntity() {
      const props = useCounter();
      return <CounterLayout {...props} />;
    }
);
```

### Wiring Dependencies

```typescript
// Development: Use real implementations
export const CounterEntityApp = CounterEntityDI({
  useCounter: useCounterFeature,
  CounterLayout: CounterLayout,
});

// Testing: Use mocks
export const CounterEntityTest = CounterEntityDI({
  useCounter: mockUseCounter,
  CounterLayout: MockLayout,
});
```

### Props Propagation Testing

```typescript
const { propsList, Component: MockLayout } = genTestPropsComponent<Props>(
  (props) => <div>{props.count}</div>
);

const TestEntity = CounterEntityDI({
  useCounter: () => ({ count: 99 }),
  CounterLayout: MockLayout,
});

render(<TestEntity />);
expect(last(propsList.current).count).toBe(99);
```

---

## 📊 Test Results

```
Test Suites: 7 passed, 7 total
Tests:       32 passed, 32 total
Snapshots:   0 total
Time:        3.158 s
```

**Coverage Breakdown:**

- Counter Feature: 13 tests
- UserProfile Feature: 13 tests
- DI Utilities: 6 tests

---

## 🎨 UI Preview

The application features a modern, responsive design with:

- **Gradient Background**: Purple gradient for visual appeal
- **Card-Based Layout**: Clean, organized component display
- **Interactive Elements**: Buttons with hover states
- **Loading States**: Skeleton loading for async operations
- **Typography**: Clear hierarchy with modern fonts

---

## 🔍 Why This Pattern?

### Benefits

✅ **Testability**: Easy to mock any dependency  
✅ **Flexibility**: Swap implementations without changing code  
✅ **Scalability**: Clear boundaries between layers  
✅ **Type Safety**: Full TypeScript inference  
✅ **Maintainability**: Easy to understand and modify  
✅ **Reusability**: Components can be composed differently

### Real-World Applications

This pattern is used in production for:

- **Complex Marking Systems**: Multi-step workflows with state management
- **Question Authoring**: Rich text editors with DI-based components
- **Admin Dashboards**: Data visualization with testable business logic
- **Real-Time Experiences**: WebSocket integration with clean separation

---

## 📚 Learn More

### Related Patterns

- **Feature-Sliced Design**: [Documentation](https://feature-sliced.design/)
- **Clean Architecture**: [Uncle Bob's Blog](https://blog.cleancoder.com/)
- **Dependency Injection**: [Martin Fowler](https://martinfowler.com/articles/injection.html)

### Tech Stack

- [React 18](https://react.dev/) - UI library
- [TypeScript 5](https://www.typescriptlang.org/) - Type safety
- [Vite 5](https://vitejs.dev/) - Build tool
- [Jest 29](https://jestjs.io/) - Testing framework
- [React Testing Library](https://testing-library.com/react) - Component testing

---

## 🤝 Contributing

Contributions are welcome! This is a learning resource, so feel free to:

- Add new features demonstrating DI patterns
- Improve tests and documentation
- Share feedback and suggestions
- Create issues for discussion

---

## 📝 License

MIT © [Alex Marutyan](https://github.com/alexmarutyan96)

---

## 👨‍💻 Author

**Alex Marutyan**

- GitHub: [@alexmarutyan96](https://github.com/alexmarutyan96)
- Portfolio: Built with patterns from production-grade applications

---

## 🙏 Acknowledgments

This project demonstrates patterns inspired by the Gradeo monorepo, a large-scale educational platform. The DI architecture and testing utilities are based on real-world production code used for:

- Marking and grading systems
- Question authoring platforms
- Teacher dashboards
- Student exam experiences

---

<p align="center">Made with ❤️ for clean, testable React code</p>
