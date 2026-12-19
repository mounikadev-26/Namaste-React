# Episode 03: Laying the Foundation | React

## Overview

This episode introduces JSX and React Components, which are fundamental concepts in React development.

We learn how JSX is transformed into JavaScript using Babel, how React elements are created and rendered, and how functional components can be composed to build reusable user interfaces.

## 1. Important Concepts & Theory

### 1.1 Introduction to JSX

**What is JSX?**

JSX stands for JavaScript XML. It is a syntax extension for JavaScript that allows developers to write HTML-like markup inside JavaScript.

JSX makes UI code more readable and developer-friendly compared to manually creating elements using `React.createElement()`.

**Example:**

```jsx
const heading = <h1>Namaste React</h1>;
```

Without JSX, the same React element can be created using:

```javascript
const heading = React.createElement("h1", { id: "heading" }, "Namaste React");
```

Both approaches describe the same React element.

**Important Points:**

- JSX is a syntax extension of JavaScript, not HTML.
- JSX is not mandatory for React development.
- Browsers cannot directly understand JSX.
- JSX must be transformed into JavaScript before execution.
- JSX improves code readability and maintainability.

### 1.2 How JSX Gets Transformed into JavaScript

**Why is JSX transformed?**

JavaScript engines do not understand JSX syntax directly because JSX is not part of standard JavaScript syntax.

Therefore, JSX must be transformed into regular JavaScript before the browser can execute it.

**Role of Parcel and Babel**

- **Parcel:** A bundler that manages the application build process.
- **Babel:** A JavaScript compiler that transforms JSX into JavaScript.

Parcel uses Babel as part of its build process to transform JSX.

**JSX Transformation Flow (Classic Runtime)**

```text
JSX
  |
  v
Babel (Transpilation)
  |
  v
React.createElement()
  |
  v
React Element (JavaScript Object)
  |
  v
React Rendering Process
  |
  v
React DOM updates the Browser DOM
  |
  v
UI displayed in the Browser
```

**Understanding Each Step:**

1. **JSX:** Developers write UI markup using JSX syntax.

2. **Babel:** Babel transforms JSX into regular JavaScript.

3. **React.createElement():** In the classic JSX transformation, JSX is converted into `React.createElement()` calls.

4. **React Element:** `React.createElement()` creates a JavaScript object that describes the UI, including its type, props and children.

5. **React Rendering:** React processes the element descriptions and evaluates components to determine what should appear on the screen.

6. **React DOM:** React DOM commits the necessary changes to the browser DOM.

7. **Browser:** The browser displays the updated UI.

**Example:**

Original JSX:

```jsx
const heading = <h1>Namaste React</h1>;
```

Conceptually transformed by Babel:

```javascript
const heading = React.createElement("h1", null, "Namaste React");
```

The `React.createElement()` creates a React element object. React DOM subsequently handles the DOM updates.

**Important Technical Note:**

The above flow represents the classic JSX transformation taught in this episode.

Modern React projects can use the automatic JSX runtime, where Babel transforms JSX into calls such as `_jsx()` and `_jsxs()` imported from `react/jsx-runtime`, rather than `React.createElement()`.

The React rendering and DOM update process still happens after the transformation.

### 1.3 Difference Between HTML and JSX

JSX looks similar to HTML, but there are differences in syntax and attribute conventions.

| HTML                                      | JSX                                      |
| ----------------------------------------- | ---------------------------------------- |
| Uses `class`                              | Uses `className`                         |
| Uses standard HTML attribute conventions  | Uses React-compatible property names     |
| Uses hyphenated names for some attributes | Many DOM properties use camelCase        |
| Uses HTML syntax                          | Allows JavaScript expressions using `{}` |

**Example:**

HTML:

```html
<div class="container">
  <h1>Welcome</h1>
</div>
```

JSX:

```jsx
<div className="container">
  <h1>Welcome</h1>
</div>
```

### 1.4 JSX Syntax Rules

**Single-Line JSX**

```jsx
const heading = <h1>Namaste React</h1>;
```

**Multi-Line JSX**

```jsx
const heading = (
  <div>
    <h1>Namaste React</h1>
    <p>Learning React</p>
  </div>
);
```

**Important Rules:**

- JSX must be a valid JavaScript expression.
- Multiple sibling elements must be wrapped in a single parent element or a Fragment (`<>...</>`).
- Use `className` instead of `class`.
- Many JSX DOM properties use camelCase naming conventions.
- JavaScript expressions can be embedded inside JSX using curly braces `{}`.
- Multi-line JSX is commonly wrapped in parentheses for readability.

### 1.5 React Components

**What are React Components?**

Components are reusable building blocks used to create React user interfaces.

They allow developers to divide an application into smaller, manageable and reusable sections.

There are two types of components:

**1. Class-Based Components**

- Created using JavaScript ES6 classes.
- Older approach to writing React components.
- Still supported by React.

**2. Functional Components**

- Created using JavaScript functions.
- Modern and commonly preferred approach.
- Can use React Hooks to manage state and other React features.

### 1.6 Functional Components

**What is a Functional Component?**

A functional component is a JavaScript function that returns a React-renderable value, commonly JSX.

**Example:**

```jsx
const HeadingComponent = () => {
  return <h1>Namaste React</h1>;
};
```

**Different Ways to Write Functional Components**

Method 1: Explicit Return

```jsx
const HeadingComponent = () => {
  return <h1>Namaste React</h1>;
};
```

Method 2: Implicit Return

```jsx
const HeadingComponent = () => <h1>Namaste React</h1>;
```

Method 3: Single-Line Return

```jsx
const HeadingComponent = () => <h1>Namaste React</h1>;
```

All three approaches create functional components.

**Component Naming Convention**

React component names should start with a capital letter.

```jsx
const HeadingComponent = () => <h1>Namaste React</h1>;
```

Capitalization allows React to distinguish custom components from built-in HTML elements.

### 1.7 Rendering Functional Components

Functional components can be rendered using JSX component syntax.

```jsx
const HeadingComponent = () => <h1>Namaste React</h1>;

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HeadingComponent />);
```

When React encounters `<HeadingComponent />`, it creates a React element representing that component. React then invokes the component during rendering and processes its returned output.

**Different Ways Discussed in the Episode:**

```jsx
<HeadingComponent />

<HeadingComponent></HeadingComponent>

{HeadingComponent()}
```

The recommended approach is:

```jsx
<HeadingComponent />
```

It allows React to handle the component through its normal rendering process.

**Component vs React Element**

| React Component                | React Element                     |
| ------------------------------ | --------------------------------- |
| A JavaScript function or class | A JavaScript object describing UI |
| Defines how UI is produced     | Describes what should be rendered |
| Example: `HeadingComponent`    | Example: `<HeadingComponent />`   |

### 1.8 React Component Composition

**What is Component Composition?**

Component composition means using one React component inside another component.

It helps developers build complex user interfaces by combining smaller, reusable components.

**Example:**

```jsx
const Title = () => <h1>Namaste React</h1>;

const HeadingComponent = () => (
  <div id="container">
    <Title />
  </div>
);
```

**Understanding the Example:**

- `Title` is the child component.
- `HeadingComponent` is the parent component.
- `Title` is included inside `HeadingComponent` using JSX.

Conceptually, the resulting UI structure is:

```jsx
<div id="container">
  <h1>Namaste React</h1>
</div>
```

**Benefits of Component Composition:**

- Reusability.
- Better code organization.
- Easier maintenance.
- Separation of responsibilities.
- Scalable application structure.

**Important Note:**

Avoid uncontrolled recursive component relationships where components continuously render each other. This can lead to infinite recursion and stack overflow errors.

### 1.9 JavaScript Inside JSX

JavaScript expressions can be written inside JSX using curly braces `{}`.

This allows developers to display dynamic values and use JavaScript expressions within the UI.

**Example 1: Using Variables**

```jsx
const number = 10000;

const HeadingComponent = () => (
  <div>
    {number}
    <h1>Namaste React</h1>
  </div>
);
```

The value of `number` is evaluated and displayed inside the component.

**Example 2: Using JavaScript Expressions**

```jsx
const HeadingComponent = () => <div>{10 + 20}</div>;
```

Output:

```text
30
```

**Example 3: Using React Elements**

```jsx
const element = <span>React Element</span>;

const HeadingComponent = () => (
  <div>
    {element}
    <h1>Namaste React</h1>
  </div>
);
```

**Important Learning:**

Curly braces allow JavaScript expressions inside JSX, including:

- Variables.
- Arithmetic expressions.
- Function calls.
- Ternary expressions.
- React elements.

JavaScript statements such as `if` and `for` cannot be directly placed inside JSX expression positions. Their logic can be handled outside JSX or through suitable expressions.

### 1.10 Advantages of JSX

**1. Improved Code Readability**

JSX makes UI structures easier to read compared to manually creating elements using `React.createElement()`.

**2. Simpler UI Development**

Developers can write UI structures using familiar HTML-like syntax.

**3. Helps Prevent XSS Attacks**

React escapes values embedded in JSX text and attributes by default.

This helps protect applications against Cross-Site Scripting (XSS) when displaying untrusted data.

However, developers must still be careful with unsafe HTML injection practices such as `dangerouslySetInnerHTML`.

**4. Better Development Experience**

JSX works with development tools that provide useful syntax errors and warnings.

---

## 2. Important Technical Learnings

1. JSX is a syntax extension of JavaScript, not HTML.
2. Babel transforms JSX into JavaScript.
3. Parcel manages the build process and uses Babel for JSX transformation.
4. In the classic JSX runtime, JSX is transformed into `React.createElement()` calls.
5. `React.createElement()` creates React element objects.
6. React elements are JavaScript objects that describe the UI.
7. React DOM handles committing changes to the browser DOM.
8. Functional components are JavaScript functions that return React-renderable values.
9. Component names should start with capital letters.
10. Components are rendered using JSX component syntax.
11. Component composition allows components to be nested inside other components.
12. Curly braces `{}` allow JavaScript expressions inside JSX.
13. React escapes values rendered through JSX by default, helping protect against XSS.

## 3. Key Takeaways

- JSX makes React UI code readable and developer-friendly.
- Understanding JSX transformation helps explain how React processes UI descriptions.
- Functional components are the foundation of modern React development.
- Component composition helps build reusable and maintainable applications.
- JavaScript expressions can be embedded inside JSX using curly braces.
