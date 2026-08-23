# TaskFlow

TaskFlow is a simple and responsive task management application built with HTML, CSS, and JavaScript. It helps users quickly record tasks, mark them as completed, and remove tasks they no longer need.

## Live Demo

[Open TaskFlow](https://aymanbassam.github.io/taskflow/)

## Features

- Add a new task using the Add button or the Enter key.
- Prevent empty tasks from being added.
- Display active tasks in a pending tasks section.
- Move finished tasks to a completed tasks section.
- Delete pending or completed tasks.
- Automatically clear and refocus the input after adding a task.
- Responsive layout for desktop and mobile screens.

## Technologies

- HTML5
- CSS3
- JavaScript ES6+
- DOM manipulation

## Project Structure

```text
taskflow/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

1. Download or clone the project.
2. Open the project folder.
3. Open `index.html` in a web browser.

No installation or external dependencies are required.

## How It Works

1. The user enters a task in the input field.
2. JavaScript handles the form submission without reloading the page.
3. A new task element is created and added to the pending tasks list.
4. Clicking **Complete** moves the task to the completed tasks list.
5. Clicking **Delete** removes the task from the page.

## What I Practiced

- Selecting HTML elements with `querySelector()`.
- Handling form submission and click events.
- Preventing default form behavior with `preventDefault()`.
- Reading and validating user input.
- Creating elements with `createElement()`.
- Adding, moving, and removing DOM elements.
- Organizing JavaScript with ES6+ syntax.
- Testing common user interactions and edge cases.

## Current Limitation

Tasks are stored only while the page is open. Refreshing the page removes them because persistent browser storage is not included in this version.
