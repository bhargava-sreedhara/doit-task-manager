
# DoIt - Task Manager

A React task-management application. Logged-in users can create, update, delete and search their tasks, and see a warning on any task that is overdue. A json-server mock REST API serves as the database, so there is no separate backend.

## Features

- User login and logout
- Create, update and delete tasks. Create and Update Task use a modal popup.
- Each task has a title, introduction, description, status, priority, due date and created date
- Task cards show all task details and can be reached from the home page
- Overdue warning on the task card when the due date has passed
- Search and filter by status, priority and title
- Notifications for actions and errors using React Toastify

## Tech Stack

- React
- React Router
- Axios
- Bootstrap and Bootstrap Icons
- React Toastify
- json-server (mock REST API and database)

## Getting Started

### Prerequisites
- Node.js and npm

### 1. Clone the repository

git clone https://github.com/bhargava-sreedhara/doit-task-manager.git

cd doit-task-manager

npm install

### 2. Start the mock API (json-server)

The `mock-api` folder contains `tasks-manager.json` with sample data.

json-server writes every change back to its JSON file. If that file sits inside the React app folder, the development server detects the change and reloads the page. To avoid this, copy the `mock-api` folder to a location **outside** the app folder, for example next to it, and run the API from there:

```bash
cd ../mock-api
npx json-server tasks-manager.json --port 6001
```

The cd ../mock-api line assumes the copy sits next to the project folder.

To keep the original repository files clean, run the API only from the copy, not from the folder inside the repository.

The API runs at `http://localhost:6001`. The app is configured for this port, so keep it unchanged.

### 3. Start the React app

In a second terminal:

npm start

## Demo Login

Use a sample user from `tasks-manager.json`:

| Email / Username | Password |
|------------------|----------|
| bhargav@doit.com | 1234 |

## Register

**You could register** by clicking on the Register link on the Login Page. You could register as an author too by checking the relevant checkbox.

## Notes
- json-server saves changes back to `tasks-manager.json`. You can Restore the file with `git restore tasks-manager.json` to reset the sample data.
- This project uses a simulated backend for learning purposes. Passwords in `tasks-manager.json` are sample data only.

## Author

**Bhargavarama Sreedhara**

Full Stack Developer (MERN, Laravel, Angular, MySQL)

## GitHub:
https://github.com/bhargava-sreedhara
