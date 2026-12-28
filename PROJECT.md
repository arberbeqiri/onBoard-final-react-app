I'll read your README first, so the documentation matches it.

An uncommitted change showed up in one file, so I'll check that it's harmless.

OnBoard – Hiring Tracker: Documentation

Author: Arber Beqiri
Repository: https://github.com/arberbeqiri/onBoard-final-react-app
Note: I used Claude to help write this project.

1. About the project

OnBoard is a school project made with React. It helps small companies keep track of people who want to work for them. Job seekers make a profile, and companies move them through three steps: Applied, Interview and Hired.

2. Technologies
Technology	What it's used for
React	Building the pages and components
Vite	Running and building the project
React Router	Moving between pages
Tailwind CSS	Design
useReducer	Adding and moving candidates
useContext	The logged-in user and their role
Browser drag and drop	Moving the cards
localStorage	Saving the data
3. How to run it

You need Node.js 20.19 or newer on version 20, or 22.12 or newer.

git clone https://github.com/arberbeqiri/onBoard-final-react-app.git
cd onBoard-final-react-app
npm install
npm run dev

Then open the link that shows in the terminal.

4. Roles
Action	Job seeker	Company
See the board, search and read CVs	Yes	Yes
Add a profile	Yes	No
Move candidates	No	Yes
Edit or delete candidates	No	Yes
5. Pages
Page	Address	Description
Landing	/	Explains the website
Register	/register	Makes a new account
Login	/login	Checks the email and password
Home	/board	The board, stats, search and filters
Profile	/candidate/:id	The CV of one candidate

Home and Profile are protected. A person who isn't logged in is sent to the login page.

6. Folders
src/
  components/   small parts, like the cards, columns and forms
  context/      the logged-in user and role
  data/         the four sample candidates
  pages/        the five pages
  App.jsx       the routes
  main.jsx      starts React
  index.css     Tailwind and fonts
7. Data

A candidate looks like this:

{
    id: 1,
    name: 'Arta Krasniqi',
    email: 'arta.krasniqi@example.com',
    phone: '044 111 222',
    about: 'I like building websites and I learn new things fast.',
    school: 'University',
    diploma: true,
    skills: 'HTML, CSS',
    column: 'Applied'
}
localStorage key	What it saves
users	Accounts: email, password and role
currentUser	Who is logged in
candidates	All candidates and their columns
8. How moving a card works
The card saves the candidate's id in onDragStart.
The column reads the id in onDrop.
Home dispatches a move action.
The reducer returns a new list with the candidate in the new column.
useEffect saves the list in localStorage.

On touch screens, companies use the Stage list on the card.

9. Limits
There is no backend, so the login is not secure and the roles are simulated.
Passwords are saved in the browser as normal text.
The data stays in one browser and isn't shared between computers.
10. Ideas for the future
A real backend and database
Secure login
Profile photos

One small thing: RoleContext.jsx has a change you haven't committed, a ; at the end of the last line. It breaks nothing. You can undo it with:

git restore src/context/RoleContext.jsx

Do you want this documentation as a Word file?

## New features

### Job list

Companies post jobs, and job seekers apply to one.

| Page | Address | What it does |
|---|---|---|
| Jobs | `/jobs` | Shows all jobs. Companies can also post a job. |
| Apply | `/apply/:id` | Shows one job and the profile form |

How it works:

1. A company fills in the job, the company name, the place and a short text.
2. The job is saved in `db.json` with POST. `owner` is the email of the company account.
3. A job seeker clicks Apply and fills in the profile form.
4. The new candidate starts in Applied, and the card shows "Applied for: Driver".
5. The Jobs page counts how many people applied to each job.

Rules:

- Only companies can post jobs.
- A company can only delete its own jobs.
- Only job seekers can apply.
- If a job is deleted, the people who applied stay on the board.

A job looks like this:

```json
{
  "id": 1,
  "title": "Web developer",
  "company": "Small Web Studio",
  "place": "Prishtina",
  "text": "You build simple websites with HTML and CSS.",
  "owner": "sample@example.com"
}
```

### Interview date

A company picks the day of the interview.

1. The company moves a candidate to Interview and opens the CV.
2. It picks a day and clicks Save date.
3. The date is saved in `db.json` with PATCH, as `interviewDate`.
4. The date shows on the card and on the CV.

Job seekers can see the date but can't change it. The date only shows while the person is in Interview.

### New data on a candidate

| Name | What it saves |
|---|---|
| `job` | The name of the job, like "Driver" |
| `appliedTo` | The id of the job |
| `interviewDate` | The day of the interview, like "2027-01-05" |

### Files

| File | What it does |
|---|---|
| `pages/Jobs.jsx` | Gets, adds and deletes jobs |
| `pages/Apply.jsx` | Shows one job and sends the application |
| `components/JobForm.jsx` | The form to post a job |
| `components/JobCard.jsx` | One job in the list |
| `components/InterviewForm.jsx` | The date field and the Save date button |