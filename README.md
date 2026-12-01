# CS597_GroupProjectManagement
This is a High fidelity prototype. We are going to be making a web app that tracks all important group work topics such as tasks management, contributions, and record keeping!


Interest: We are interested in improving college students' experiences in keeping a more clear and reliable record of meeting notes, and who contributed what and when during group projects. We are also interested in how much they feel that record reflects their actual effort. 
Problem: We believe group work can get really complex, and there isn't usually a clear record of what exactly happened during the course of a project. This is because contributions often get scattered across random conversations across various platforms, left one's own memory, and recorded on a lot of documents. 
Solution: We believe a tool that can easily capture records for projects, reduce conflicts, make grading and peer evaluation more fair would be great. It could also give students and professors an accurate history of everything that happened for that project and it could improve the experience. 

Task 1: Assign an owner to a project task

Task 2: Find Group Member contribution history

Task 3: Catch up on project discussions and decisions


# Team Ledger prototype
npm install
npm run dev

State lives in src/store.js (zustand + localStorage). Seed data in src/data.js.
"Reset demo" in the header restores seed data.
Teammates: add a slice to the store, a page in src/pages, and swap the Placeholder route in src/App.jsx.
# CS597_GroupProjectManagement
This is a High fidelity prototype. We are going to be making a web app that tracks all important group work topics such as tasks management, contributions, and record keeping!


Interest: We are interested in improving college students' experiences in keeping a more clear and reliable record of meeting notes, and who contributed what and when during group projects. We are also interested in how much they feel that record reflects their actual effort. 
Problem: We believe group work can get really complex, and there isn't usually a clear record of what exactly happened during the course of a project. This is because contributions often get scattered across random conversations across various platforms, left one's own memory, and recorded on a lot of documents. 
Solution: We believe a tool that can easily capture records for projects, reduce conflicts, make grading and peer evaluation more fair would be great. It could also give students and professors an accurate history of everything that happened for that project and it could improve the experience. 

## Team contribution statement

- **Gianelli:** Built the core app structure and implemented Task 1 task ownership and management features.
- **Sofia:** Implemented Task 2 contribution tracking, contribution history, summaries, and supporting interface components.
- **Raynelis:** Implemented Task 3 discussion, chat interaction, meeting-note, and Records dashboard features.
- **Hanna:** Implemented Task 3 decision history, decision creation, search, sorting, and task-filtering features.

## Requirements

- [Node.js](https://nodejs.org/) (use a current LTS version)
- npm (included with Node.js)

## Run the app locally

1. Open PowerShell or a terminal in the project folder
2. Install dependencies. Run this after cloning the repository or when `package.json` changes:

   ```
   npm install
   ```

3. Start the development server:

   ```
   npm run dev
   ```

4. Open the local URL printed in the terminal, such as:

   ```text
   http://localhost:5173
   ```

While the development server is running, saved code changes appear in the browser automatically. Press `Ctrl+C` in the terminal to stop it.

## Test the production build

Before submitting or merging changes, check that the project can build:

```
npm run build
```

To preview that built version locally, run:

```
npm run preview
```

Open the URL printed by the terminal. `npm run dev` is the normal command for development; `npm run preview` is only for checking the production build.

## Main features

- **Tasks:** assign owners and follow project work.
- **Contributions:** record and review member contribution history.
- **Records:** review and add meeting notes, catch up on discussions, manage decisions, and use the Records dashboard.

## Project notes

- Global task and contribution state is managed in `src/store.js` and saved in browser local storage.
- Records seed data and Records page components are in `src/records/`.
- The **Reset demo** button restores the Task and Contribution demo data. Discussion, decision, and meeting-note additions last for the current browser session.
