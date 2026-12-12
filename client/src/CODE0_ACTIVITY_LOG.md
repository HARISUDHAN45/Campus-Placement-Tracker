# Code0 Development Activity Log

**Project:** Campus Placement Tracker  
**Purpose:** Document how Code0 assisted during development and how its suggestions were independently reviewed and tested.

## Activity 1 – Initial React Component Review

**File reviewed:** `client/src/App.jsx`

**What I asked Code0:**
I requested a code review of my initial Campus Placement Tracker React component.

**Suggestions provided by Code0:**
1. Apply CSS classes consistently to JSX elements.
2. Introduce React state management using `useState`.
3. Separate the application into reusable components.
4. Implement an interactive application form.
5. Improve accessibility using semantic HTML and appropriate attributes.
6. Implement responsive styling using CSS Grid and Flexbox.

**Changes accepted:**
- Introduced React `useState` to manage application records.
- Created a reusable `ApplicationForm.jsx` component.
- Created a reusable `StatsSummary.jsx` component.
- Started organizing the frontend using a components folder.

**Independent verification:**
- Checked that the application form accepts company name, job role and application status.
- Added a test application and verified that it appeared in the application list.
- Verified that dashboard statistics updated automatically.
- Checked that the components were connected correctly through React props.

**Outcome:**
The initial static dashboard was improved with React state management and reusable components. Further development is ongoing.


### Evidence – Activity 1

**Screenshot:** Initial App.jsx code review by Code0.

![Code0 App.jsx Review](client/src/screenshots/code0/activity-01-app-review.png)

**Evidence description:**
Screenshot showing the Code0 review of the initial React component and its recommendations regarding CSS classes, state management, reusable components, interactivity, accessibility and responsive design.
