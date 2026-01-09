# CLI Todo Application

A simple command-line interface (CLI) todo application built with Python that allows users to manage their tasks through basic CRUD operations.

## Features

- **Add Tasks**: Create new tasks with titles and optional descriptions
- **View Tasks**: List all tasks with their completion status
- **Update Tasks**: Modify existing task titles and descriptions
- **Delete Tasks**: Remove tasks from your list
- **Toggle Completion**: Mark tasks as complete/incomplete

## Requirements

- Python 3.13 or higher
- UV package manager

## Installation

1. Clone or download the repository
2. Install dependencies using UV:
   ```bash
   uv sync
   ```

## Usage

Run the application using:
``
```

The application provides a menu-driven interface:

1. **Add Task**: Enter a title (required) and description (optional) to create a new task
2. **View Tasks**: Display all tasks with their ID, title, status, and description
3. **Update Task**: Enter a task ID and provide new title/description values
4. **Delete Task**: Enter a task ID to remove a task
5. **Toggle Complete**: Enter a task ID to switch between complete/incomplete status
6. **Exit**: Quit the application

## Project Structure

```
src/
├── models/
│   └── task.py          # Task data model
├── services/
│   └── task_service.py  # Task business logic
└── cli/
    └── main.py          # CLI entry point and menu logic

tests/
├── unit/
│   └── test_task.py     # Task model tests
└── integration/
    └── test_cli.py      # CLI integration tests
```

## Testing

Run the unit tests:
```bash
python -m pytest tests/unit/
```

Run the integration tests:
```bash
python -m pytest tests/integration/
```

Run all tests:
```bash
python -m pytest
```

## Architecture

The application follows a simple layered architecture:

- **Models**: Define data structures (Task model)
- **Services**: Handle business logic (TaskService)
- **CLI**: Handle user interface and input/output

## Data Storage

The application uses in-memory storage only, meaning all data is lost when the application exits. This is intentional for simplicity and demonstration purposes.

## Development

All code was generated using Claude Code following the Spec-Driven Development methodology. The implementation adheres to the architectural simplicity principle and functional completeness requirements defined in the project constitution.