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

---

# Week 6

1. What happens from the moment you click Place order until the new order appears on your Orders page?

When I click Place order, the form is checked first, then `handlePlaceOrder` in CartPage runs. It calls `placeOrders()` in `services/orders.js`. This function splits my cart by vendor, so if I order from two shops I get two orders. All the orders are saved together with a batch (`writeBatch` and `batch.commit()`), with status "Received" and the time from `serverTimestamp()`. After that, the cart is cleared with `clearCart()` and the page goes to /orders. The Orders page uses `useMyOrders`, which listens to my orders with `onSnapshot`. When the new order is saved, Firestore sends it to this listener and the list updates by itself. That is why I never call `setOrders` myself, because the listener already does it for me.

2. Why is orders a top-level collection, and why does each order copy vendorName and the item name and price?

Orders is a top-level collection so I can get all my orders with one query using `where('studentUid', '==', uid)`, even if they are from different shops. If orders were inside each vendor, I would need to check every vendor one by one. Each order copies the vendor name and the item name and price because the order should show what I actually bought at that time. If the shop changes the price later, my old order still shows the old price. It also makes the Orders page faster, because it does not need extra reads to find the vendor or item names. Firestore has no joins like SQL, so copying the data is normal.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it?

My feature is order notes per item (digit 7). Before checkout the note is saved in the cart in localStorage. When I place the order, the note is saved in Firestore at `orders/{orderId}` inside the `items` array, as `items[].note`. If there is no note, it saves an empty string, because Firestore does not accept undefined. The note is shown on the Orders page, and it updates live because the orders come from `onSnapshot`. This is the line that reads it in `OrdersPage.jsx`:

```jsx
{i.note && <p className="muted">Note: {i.note}</p>}
```

## Bugs I had this week

- ESLint gave an error in `useVendors` because I called `setLoading(true)` inside `useEffect`. I moved it into the `reload()` function and the error was gone.
- After removing the orders from CartProvider, I got "setOrders is not defined". I forgot to delete the old `placeOrder` function, so I deleted it.
- The order tracker showed nothing and the buttons disappeared. I had typed "Received " with a space in the console, so it did not match "Received". I retyped it without the space.

---

# Week 7

1. Copy one rule from your firestore.rules and explain it line by line.

```
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
```

This rule protects the menu of each shop. The first line, `allow read: if true`, means everyone can see the menu. The second line says who can add, edit or delete menu items. `isAdmin()` checks if my role in `users/{uid}` is `admin`. `vendorOwner(vendorId) == request.auth.uid` checks if I am the owner of this shop. So only the admin or the shop owner can change the menu. A student is neither, so they are denied.

2. For users, vendors, menu and orders: who can read and who can write each one?

| Collection | Who can read | Who can write |
|---|---|---|
| users | Only the user and the admin | The user can edit their own profile but not their role. Only the admin can change a role |
| vendors | Everyone can read approved shops. The owner and the admin can also read unapproved ones | A student can apply. The owner can edit their shop but cannot approve it. Only the admin can approve |
| menu | Everyone | Only the shop owner and the admin |
| orders | The student who ordered, the shop owner and the admin | The student creates the order. The vendor can only change the status. The student can change the pickup time or cancel only while it is "Received" |

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

Hiding a button only changes what the student sees. The React code runs in the student's own browser, so they can open F12 and send a request to Firestore directly, without any button. What really stops it is the Firestore Security Rules. The rules run on Google's server and check every request before it is allowed. So even if the student skips the app, the rules still block them. I tested this in the Rules Playground, and a student changing a menu price was denied.

---

# Week 8

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

I have 13 tests in 4 files, and they all pass with `npm test`.

| Test file | What it checks | Bug it would catch |
|---|---|---|
| `validation.test.js` | The checkout form rejects empty fields and a pickup time outside 07:00–22:00 | Students ordering when the shop is closed |
| `MenuItemCard.test.jsx` | The card shows the price, Add to cart works, and Sold out is disabled | Ordering an item that is sold out |
| `ProtectedRoute.test.jsx` | A guest is sent to login, a logged-in user sees the page | A guest opening My Orders |
| `features.test.js` | My order notes are saved on the right item, trimmed, and cut to 200 characters | Empty or very long notes saved in Firestore |

I used `vi.mock` to fake `useAuth`, so the tests do not need real Firebase. I also broke the code on purpose (22:00 to 23:30) and a test failed, so the tests really work.

2. Your deployment: the steps you ran, your live URL, and one problem you hit with its fix.

My live URL is https://campuseat-2415077.web.app. I installed the Firebase CLI, ran `firebase login`, then `firebase init hosting` with public folder `dist` and single-page app: Yes. Now `npm run deploy` builds the app and uploads it with my `firestore.rules`. I tested it on my phone: login, ordering and opening /orders directly all work. One problem was an `EACCES` permission error when installing the Firebase CLI, which I fixed by running it with `sudo`. Deep links do not give a 404 because `firebase.json` sends every path to `index.html`.

3. One decision from Weeks 5–8 you would make differently now, and why.

I would put my logic in separate pure functions from the start. My checkout validation was inside `CheckoutForm.jsx` and my note trimming was inside `orders.js`, so they were hard to test. This week I had to move them to `validation.js` and `features.js` first. After that, each test was only a few lines and very fast.
