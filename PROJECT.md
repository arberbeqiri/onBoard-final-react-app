# OnBoard – Hiring Tracker: Documentation

**Author:** Arber Beqiri
**Repository:** https://github.com/arberbeqiri/onBoard-final-react-app
**Note:** I used Claude to help write this project.

## 1. About the project

OnBoard is a school project made with React. It helps small companies keep track of people who want to work for them. Companies post jobs, job seekers apply with a profile, and companies move them through three steps: Applied, Interview and Hired.

## 2. Technologies

| Technology | What it's used for |
|---|---|
| React | Building the pages and components |
| Vite | Running and building the project |
| React Router | Moving between pages |
| Tailwind CSS | Design |
| useReducer | Loading, adding and moving candidates |
| useContext | The logged-in user and their role |
| Browser drag and drop | Moving the cards |
| JSON Server | Saving the candidates and the jobs |
| localStorage | Saving the accounts |

## 3. How to run it

Run `npm install` once. Then run `npm run server` in one terminal and `npm run dev` in a second one.

## 4. Roles

| Action | Job seeker | Company |
|---|---|---|
| See the board and the jobs, search and read CVs | Yes | Yes |
| Add a profile | Yes | No |
| Apply to a job | Yes | No |
| Post a job and delete their own jobs | No | Yes |
| Move, edit or delete candidates | No | Yes |
| Pick an interview date | No | Yes |

## 5. Pages

| Page | Address | Description |
|---|---|---|
| Landing | `/` | Explains the website |
| Register | `/register` | Makes a new account |
| Login | `/login` | Checks the email and password |
| Home | `/board` | The board, stats, search and filters |
| Profile | `/candidate/:id` | The CV of one candidate |
| Jobs | `/jobs` | All jobs, and the form to post one |
| Apply | `/apply/:id` | One job and the profile form |

A person who isn't logged in can only open Landing, Register and Login.

## 6. Data

The candidates and the jobs are in `db.json`.

| Candidate | What it saves |
|---|---|
| `id`, `name`, `email`, `phone`, `about` | Who the person is |
| `school`, `diploma`, `skills` | What the person finished and knows |
| `column` | Applied, Interview or Hired |
| `job`, `appliedTo` | The name and the id of the job |
| `interviewDate` | The day of the interview, like "2027-01-05" |

| Job | What it saves |
|---|---|
| `id`, `title`, `company`, `place`, `text` | The job |
| `owner` | The email of the company that posted it |

| localStorage key | What it saves |
|---|---|
| `users` | Accounts: email, password and role |
| `currentUser` | Who is logged in |

## 7. Requests to JSON Server

| Request | When |
|---|---|
| GET | Loading the candidates or the jobs |
| POST | Adding a candidate or a job |
| PATCH | Moving a candidate or saving the interview date |
| PUT | Saving the edit form |
| DELETE | Deleting a candidate or a job |

## 8. How moving a card works

1. The card saves the candidate's id in `onDragStart`.
2. The column reads the id in `onDrop`.
3. Home sends the new column to JSON Server with PATCH.
4. Home dispatches a `move` action.
5. The reducer returns a new list with the candidate in the new column.

On touch screens, companies use the Stage list on the card.

## 9. Job list and interview date

- A company posts a job, and a job seeker clicks Apply and fills in the profile form.
- The new candidate starts in Applied, and the card shows the name of the job.
- If a job is deleted, the people who applied stay on the board.
- The interview date shows on the card and the CV only while the person is in Interview.

## 10. Limits

- The login is not secure, and the roles are simulated.
- Passwords are saved in the browser as normal text.
- JSON Server is only for practice and runs on your own computer.

## 11. Ideas for the future

- A real backend with a secure login
- Profile photos