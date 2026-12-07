# Smart Attendance System (SAS)

## Getting Started

1. Clone the repository.
2. Navigate to the `client/` directory.
3. Run `npm ci` to install dependencies.
4. Run `npm run dev` to start the development server.

## Development Guidelines

- Remove `.gitkeep` files once their directories contain actual project files.
- Follow the existing feature-based folder structure.
- Keep feature-specific components, hooks and types inside their respective feature directories.
- Place reusable components and utilities in the shared directories.
- Use Prettier to maintain consistent code formatting.
- Never commit environment variables, credentials or `node_modules`.
- Install dependencies only when necessary and commit the updated lockfile.

## Git Workflow

- Create a separate branch for each task or feature.
- Use clear and descriptive commit messages.
- Submit a pull request for code review before merging into `main`.
- Make sure the application builds successfully before submitting a pull request.

## Backend

The backend technology is yet to be decided. Avoid initializing the `server/` directory until the team has agreed on the technology.