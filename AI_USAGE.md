# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): None 
- What I asked for: N/A
- What I kept, changed or rejected, and why: Completed the lab independently without using any ai . 
- One thing the AI got wrong and how I fixed it: N/A

## Week 3
- Tool(s): ChatGPT 
- What I asked for: Help with vendor data, fetching, cart, checkout and order notes.
- What I kept, changed or rejected, and why: Kept the code and explanations to help me understand the lab.
- One thing the AI got wrong and how I fixed it: The vendor border was hidden on hover. Codex fixed the CSS after I reported it...

## Week 4
- Tool(s): Chatgpt
- What I asked for: Checked my week 3 code, then helped me do Part B (useVendors, cart context, useCart and the pages/routes).
- What I kept, changed or rejected, and why: Kept most of it since it matched the lab sheet. Asked it to explain the changes so I understand how context and routing work. Tested with the "Test yourself" steps.
- One thing the AI got wrong and how I fixed it: Orders page didn't show the item notes, so I added them myself for my feature (order notes).


## Week 5
- Tool(s): Chatgpt
- What I asked for: To check my project against the Week 5 lab sheet and help me with B2–B6.
- What I kept, changed or rejected, and why: Kept the code because it matches the lab sheet. I asked it to explain each file so I understand it, and I tested everything myself.
- One thing the AI got wrong and how I fixed it: No bugs in my tests. But the guest "Log in to add notes" message never shows, because guests cannot open the cart page.

## Week 6
- Tool(s): Chatgpt
- What I asked for: Help to go through Part A and Part B step by step, explain the code for my test, and check my files when I got errors.
- What I kept, changed or rejected, and why: Kept the code because it follows the lab sheet. I typed it myself and asked it to explain each part, like onSnapshot, batch, updateDoc and deleteDoc. It also changed some lab code to fit my own files, like keeping my Open/Closed badge on the vendor page. I tested everything myself with the Firebase console.
- One thing the AI got wrong and how I fixed it: At first it checked my group repo instead of my own repo and said B1 was already done, but my own firebase.js did not have Firestore yet, so I added it. Its first useVendors code also gave an ESLint error, so we moved setLoading into reload().

## Week 7
- Tool(s): Claude Code + Codex
- What I asked for: Mostly to explain things I did not understand, like why changing a role only changes the UI and why hiding a button is not security. I also used it for help with the lab code, my errors, and the wording of my REFLECTION.
- What I kept, changed or rejected, and why: Kept the code because it follows the lab sheet. I did the Firebase console work myself, like setting roles, giving my shop to a vendor account and publishing the rules. I tested everything with three accounts (admin, student and vendor) and ran the Rules Playground tests myself.
- One thing the AI got wrong and how I fixed it: Its first way to test the "student attack" from the browser console did not work for me, so it gave me another way. One problem was my own mistake: my shop did not show on the dashboard because the `ownerUid` I pasted had an extra space, so I fixed it in the console.

## Week 8
- Tool(s): Chatgpt + Gemini + Claude
- What I asked for: To explain the slides and the lab sheet, and to guide me step by step through Part A and Part B. I also asked it to check my files when I got errors, and for help with the wording of my REFLECTION.
- What I kept, changed or rejected, and why: Kept the code because it follows the lab sheet, but it was changed to fit my own app. My CartProvider has order notes, so I kept my notes and only added useCallback and useMemo. My MenuItemCard needs `isVendorOpen`, so I added it to the tests. I did the Profiler before and after myself, ran the tests, broke the code on purpose to see a test fail, deployed with the Firebase CLI, and tested the live site on my phone.
- One thing the AI got wrong and how I fixed it: For `firebase init`, it told me to use the arrow keys to pick my project, but the menu still picked "Create a new project". I cancelled with Ctrl + C and used `--project campuseat-2415077` instead. I also made my own mistakes: I named the test folder `_test_` and saved a JSX test as `.js`, so it would not run until I renamed them.
