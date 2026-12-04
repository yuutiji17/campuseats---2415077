# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

With plain DOM, you have to micromanage every single step to change the screen. React lets you just describe what you want the end result to look like, and it does the heavy lifting for you

2. Why must a component name start with a capital letter?

React uses the capital letter to tell your custom components apart from regular HTML tags like <div> or <p>. Without it, JSX gets confused and thinks it's a built-in element.

3. What does a fragment <>...</> do, and why not just use a <div>?

React makes you return everything inside one parent wrapper, and <>...</> does that without dumping an extra, useless <div> into your HTML that could mess up your CSS styling.

4. Name one benefit of splitting the UI into small components.

It keeps your code organized and reusable, so instead of scrolling through one massive file, you can build pieces like buttons or cards once and drop them in anywhere.

---

# Week 2 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is state in React, and how is it different from a regular variable?

A regular variable just holds a value — changing it does nothing to the screen. State is special because when you update it with the setter function, React re-renders the component and shows the new value automatically.

2. What happens when you call a state setter like `setCount(count + 1)`?

React schedules a re-render. On the next render, the variable holds the new value and the UI updates to match it. The old render is not changed — React just runs the function again from the top.

3. Why do we write `onClick={handleClick}` instead of `onClick={handleClick()}`?

Writing `handleClick()` calls the function immediately when React reads that line, before the user even clicks anything. Without the parentheses, we're just passing the function itself, so React will only call it when the click actually happens.

4. What does "one-way data flow" mean in React?

Data moves downward from parent to child through props. A child component cannot reach up and change a parent's state directly — it can only tell the parent something happened through a callback function the parent passed down.

---

# Week 3 reflection

Answer each question in 1–3 sentences, in your own words.

1. What problem does `useEffect` solve, and when does it run?

React renders components in a pure way, so side effects like fetching data don't belong inside the render itself. `useEffect` lets you run that kind of code after the component appears on screen, and again whenever something in the dependency array changes.

2. Why can't you make the `useEffect` callback itself `async`?

An async function always returns a Promise, but `useEffect` expects either nothing or a cleanup function. Wrapping the async logic in a separate function inside the effect is the standard fix — that's why `useVendors.js` defines `fetchVendors` and then calls it, rather than making the whole callback async.

3. What are loading and error states, and why do we need them?

When you fetch data, there's a gap between asking for it and getting it back. Without a loading state, the page would flash as empty before the data arrives. The error state catches problems like a failed network request and lets you show a helpful message with a retry button instead of a blank screen.

4. How does filtering in a search list work — is filtered data stored in state?

No, filtered data is derived during render. You keep the full data in one state and the search text in another, then calculate the matching subset with `.filter()` while rendering. This keeps things simpler: only the raw inputs are stored, not a copy of the results.

---

# Week 4 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is "prop drilling" and why is it a problem?

Prop drilling is when you pass data through several layers of components just so a deeply nested one can use it, even though the middle components don't care about it at all. It makes the middle components harder to understand and change because they have to pass along data they don't use.

2. How does Context solve prop drilling?

Context is like Wi-Fi: `CartProvider` broadcasts the cart data at the top of the tree, and any component anywhere below it can connect directly with `useCart()`. Nothing in between needs to pass anything down.

3. What is a custom hook, and what rule does it follow?

A custom hook is a regular function that uses React's built-in hooks inside it. The rule is that its name must start with `use` — that's how React knows to enforce the rules of hooks (like not calling them inside loops or conditions) for that function.

4. How does React Router show different pages without a full page reload?

React Router listens to the URL and re-renders the matching component in place of the `<Outlet />`, without ever asking the browser to load a new HTML file. This is why navigation feels instant — only the component changes, not the whole page.