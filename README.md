# OnBoard – Hiring Tracker

I used Claude to help write this project.

OnBoard is a school project made with React. It helps small companies keep track of the people who want to work for them. Job seekers make a profile, and companies move them from Applied to Interview to Hired.

## What you can do

**Job seekers**

- Make a profile with name, email, phone, school, skills, diploma and a short text about themselves
- See the jobs and apply to one
- See the board and read the CVs

**Companies**

- Post a job, see how many people applied, and delete their own jobs
- Pick a day for the interview, which shows on the card
- Drag a candidate to another column
- Use the Stage list on the card to move a candidate on a phone
- Edit or delete a candidate from the CV page

**Everyone**

- Register, log in and log out
- Search by name or skill, and filter by school or diploma
- See how many candidates there are, how many are hired and how many have a diploma

## Made with

- React and Vite
- React Router for the pages
- Tailwind CSS for the design
- JSON Server for the candidates and the jobs

## How it works

- `useReducer` adds candidates and moves them between the columns
- `useContext` remembers who is logged in and if they are a job seeker or a company
- The browser's own drag and drop moves the cards
- `fetch` gets the candidates and the jobs from JSON Server and saves the changes in `db.json`
- `localStorage` saves the accounts

## How to run it

You need [Node.js](https://nodejs.org) 20.19 or newer on version 20, or 22.12 or newer.

```bash
git clone https://github.com/arberbeqiri/onBoard-final-react-app.git
cd onBoard-final-react-app
npm install
npm run server
```

Leave that terminal open. Open a second terminal in the same folder and run:

```bash
npm run dev
```

Then open the link that shows in the second terminal.

## Good to know

- **The login is not secure.** JSON Server is only for practice, and the passwords are saved in the browser as normal text. Please don't use a real password.
- The roles are simulated. Real permissions need a backend.
- The accounts are saved only in your own browser. The candidates and the jobs are saved in `db.json` on your computer.
- The board and the jobs need JSON Server. If it is off, they show an error.