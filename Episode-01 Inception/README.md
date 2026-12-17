# Episode 01: Inception – Introduction to React

## 1. Overview

This episode introduces React, its purpose, and how to create and render React elements in a browser using CDN links.

## 2. Important Concepts & Theory

### Library vs Framework

- **Library:** A collection of reusable functions and features that developers can call whenever needed. The developer decides when and where to use the library.
- **Framework:** Provides a predefined structure for building applications and manages the overall application flow. Developers write code within the structure provided by the framework.

**Key Difference – Inversion of Control (IoC):**

- With a library, the developer controls the flow and calls the library's functions.
- With a framework, the framework controls the application flow and calls the developer's code when required.

| Library                                        | Framework                                             |
| ---------------------------------------------- | ----------------------------------------------------- |
| Provides reusable functionality.               | Provides a predefined application structure.          |
| Developer controls the application flow.       | Framework controls the application flow.              |
| Developer calls library functions when needed. | Framework calls developer-written code when required. |
| Examples: React, jQuery.                       | Example: Angular.                                     |

React is a JavaScript library, not a framework.

### Why is React called React?

React was designed to react to changes in application data or state and update the user interface accordingly.

It allows developers to describe what the UI should look like instead of manually updating every UI change.

### What is Emmet?

Emmet is a toolkit that provides shortcuts for writing HTML and CSS. It expands abbreviations into complete code structures, helping developers write code faster.

**Example:**

Instead of manually writing:

```html
<div>
  <h1>Hello World</h1>
  <p>Welcome to React</p>
</div>
```

We can use this Emmet abbreviation:

```text
div>h1{Hello World}+p{Welcome to React}
```

After expanding the abbreviation, Emmet generates the complete HTML structure.

**Common Emmet abbreviations:**

| Abbreviation    | Expanded HTML                                      |
| --------------- | -------------------------------------------------- |
| `!`             | HTML5 boilerplate                                  |
| `div`           | `<div></div>`                                      |
| `h1`            | `<h1></h1>`                                        |
| `div.container` | `<div class="container"></div>`                    |
| `div#root`      | `<div id="root"></div>`                            |
| `ul>li*3`       | Creates a `<ul>` containing three `<li>` elements. |

### What is a CDN?

CDN stands for Content Delivery Network.

It is a network of geographically distributed servers that delivers resources such as JavaScript files, CSS files, and images to users.

In React's initial setup, CDN links allow us to load React libraries directly into an HTML file without installing them through npm.

### React CDN Links

To use React directly in an HTML file, we include two separate CDN scripts:

**1. React CDN**

```html
<script
  crossorigin
  src="https://unpkg.com/react@18/umd/react.development.js"
></script>
```

- Loads the core React library.
- Provides React features such as `React.createElement()`.
- Helps us create React elements that describe the UI.

**2. ReactDOM CDN**

```html
<script
  crossorigin
  src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"
></script>
```

- Loads the ReactDOM library.
- Provides browser DOM rendering functionality.
- Helps display React elements inside an HTML DOM container using `createRoot()` and `render()`.

**Why do we need both?**

React and ReactDOM have different responsibilities:

- React creates and describes UI elements.
- ReactDOM connects those React elements to the browser DOM and renders them.

**Important:** Include the React CDN script before the ReactDOM script because ReactDOM depends on React.

### What is `crossorigin` in a Script Tag?

The `crossorigin` attribute tells the browser how to handle a cross-origin request when loading an external script.

It controls the CORS mode and credential handling for the script request. It also affects whether detailed error information is available for cross-origin script errors.

### React vs ReactDOM

| React                                   | ReactDOM                                              |
| --------------------------------------- | ----------------------------------------------------- |
| Core React library.                     | Library responsible for browser DOM rendering.        |
| Creates React elements.                 | Renders React elements into the browser DOM.          |
| Provides `React.createElement()`.       | Provides `ReactDOM.createRoot()` and `root.render()`. |
| Describes what the UI should look like. | Displays the UI in the browser.                       |

### Development Build vs Production Build

React provides different builds for development and production environments.

**1. Development Build**

Example CDN files:

- `react.development.js`
- `react-dom.development.js`

Purpose:

- Used while developing an application.
- Provides helpful warnings and error messages.
- Includes additional development checks to help identify problems.
- Makes debugging easier.

**2. Production Build**

Example CDN files:

- `react.production.min.js`
- `react-dom.production.min.js`

Purpose:

- Used when deploying an application.
- Optimized for better performance.
- Minified to reduce file size.
- Removes development-only warnings and checks.

**Key Difference:**

| Development Build                                    | Production Build                              |
| ---------------------------------------------------- | --------------------------------------------- |
| Used during development.                             | Used for deployment.                          |
| Provides helpful warnings and debugging information. | Removes development-only warnings and checks. |
| Includes additional development checks.              | Optimized for performance.                    |
| Generally larger in size.                            | Minified and generally smaller in size.       |

**Important:** Use matching React and ReactDOM versions and corresponding development or production builds.

### What are Async and Defer?

When a browser loads a webpage, it reads and parses the HTML document to understand its structure and build the DOM (Document Object Model).

When the browser encounters an external JavaScript file, it needs to download and execute that file.

By default, a normal external script can block HTML parsing while it downloads and executes.

The `async` and `defer` attributes change how the browser downloads and executes external JavaScript files.

**Important Terms:**

- **HTML Parsing:** The process of reading HTML and building the DOM structure.
- **Downloading:** Fetching the external JavaScript file from its source.
- **Execution:** Running the downloaded JavaScript code.

**1. Normal Script (Without Async or Defer)**

```html
<script src="script.js"></script>
```

- Browser starts parsing HTML.
- When it encounters the script, HTML parsing pauses.
- The browser downloads the JavaScript file.
- The browser executes the JavaScript.
- HTML parsing resumes after execution.

**2. Async**

```html
<script async src="script.js"></script>
```

- JavaScript downloads while HTML parsing continues.
- As soon as downloading finishes, JavaScript execution begins.
- HTML parsing pauses during JavaScript execution.
- Execution order is not guaranteed when multiple scripts use `async`.

**3. Defer**

```html
<script defer src="script.js"></script>
```

- JavaScript downloads while HTML parsing continues.
- HTML parsing is allowed to finish.
- JavaScript executes after HTML parsing is completed.
- Deferred scripts execute in the order they appear in the HTML.
- They execute before the `DOMContentLoaded` event.

**Async vs Defer vs Normal Script:**

| Normal Script                                                          | Async                                                      | Defer                                                                                |
| ---------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| HTML parsing pauses while the script downloads and executes.           | Downloads while HTML parsing continues.                    | Downloads while HTML parsing continues.                                              |
| Executes immediately after downloading.                                | Executes as soon as downloading finishes.                  | Executes after HTML parsing completes.                                               |
| Blocks HTML parsing during download and execution.                     | Blocks HTML parsing during execution only.                 | Does not block HTML parsing during download.                                         |
| Maintains its position in the HTML execution flow.                     | Execution order is not guaranteed across multiple scripts. | Maintains document order across deferred scripts.                                    |
| Suitable when the script must execute at its position in the document. | Suitable for independent scripts.                          | Suitable for scripts that need the parsed DOM or depend on earlier deferred scripts. |

**Important Points to Remember:**

- `async` and `defer` are used with external classic scripts.
- Both allow JavaScript downloading to happen without blocking HTML parsing.
- `async` prioritizes executing the script as soon as it is available.
- `defer` waits until HTML parsing is complete before execution.
- Deferred scripts preserve their order, whereas async scripts do not guarantee execution order.
- `DOMContentLoaded` fires after HTML parsing and after deferred scripts have executed.

### React.createElement()

`React.createElement()` creates a React element.

**Syntax:**

```js
React.createElement(type, props, ...children);
```

- `type`: HTML tag name or React component.
- `props`: Object containing attributes and properties.
- `children`: Content or nested React elements.

### What is a React Element?

A React element is a JavaScript object that describes what should appear on the UI. It is not the actual browser DOM element.

### Creating and Rendering React Elements

```js
const heading = React.createElement("h1", { id: "title" }, "Hello World");

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);
```

- `createRoot()` creates a React root associated with the DOM container.
- `root.render()` renders the React element inside that container.
- React manages the content rendered inside the root container.

### Nested React Elements

React elements can be nested inside other React elements to create UI structures.

The `children` argument can contain text or other React elements, allowing us to build nested structures.

## 3. Important Technical Learnings

- Emmet abbreviations help generate HTML and CSS structures quickly.
- React and ReactDOM are separate libraries with different responsibilities.
- `React.createElement()` creates a React element object.
- The props argument is used to pass attributes to an element.
- React elements can contain nested elements as children.
- `ReactDOM.createRoot()` creates the root for rendering.
- `root.render()` displays the React element inside the root container.
- The React CDN script must be loaded before the ReactDOM CDN script.
- Development builds provide debugging support, while production builds are optimized for deployment.
- Normal external scripts can block HTML parsing during downloading and execution.
- `async` executes as soon as the script downloads, while `defer` waits until HTML parsing is complete.
- Deferred scripts maintain execution order, whereas async scripts do not guarantee it.

## 4. Key Takeaways

- React is a JavaScript library used to build user interfaces.
- React describes the UI, while ReactDOM renders it into the browser DOM.
- CDN links allow libraries to be loaded directly into an HTML file.
- React elements are JavaScript objects that describe the UI.
- Nested elements help create structured UI layouts.
- Emmet makes writing HTML and CSS faster through abbreviations.
- Development and production builds serve different purposes.
- Understanding HTML parsing and JavaScript execution helps explain the difference between normal scripts, `async`, and `defer`.
