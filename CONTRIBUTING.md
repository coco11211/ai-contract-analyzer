# Contributing to AI Contract Analyzer

Thank you for your interest in contributing to AI Contract Analyzer! This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help create a welcoming environment for all contributors

## How to Contribute

### Reporting Bugs

1. **Check existing issues** to avoid duplicates
2. **Use the bug report template**
3. **Include**:
   - Application version
   - Windows version
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Error messages/logs

### Suggesting Features

1. **Check existing feature requests**
2. **Use the feature request template**
3. **Describe**:
   - The problem you're trying to solve
   - Your proposed solution
   - Alternative solutions considered
   - How it benefits users

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the coding standards
   - Add tests if applicable
   - Update documentation

4. **Commit your changes**
   ```bash
   git commit -m "feat: add new feature description"
   ```

   Use conventional commits:
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation
   - `style:` - Formatting
   - `refactor:` - Code restructuring
   - `test:` - Adding tests
   - `chore:` - Maintenance

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request**
   - Describe your changes
   - Link related issues
   - Request review

## Development Setup

### Prerequisites

- Node.js 18+
- npm 9+
- Git
- Windows 11 (for testing)

### Setup Steps

```bash
# Clone your fork
git clone https://github.com/yourusername/ai-contract-analyzer.git
cd ai-contract-analyzer

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env and add your API key

# Start development
npm run watch
# In another terminal:
npm start
```

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Enable strict mode
- Provide type definitions
- Avoid `any` when possible

### React

- Use functional components
- Use hooks for state management
- Follow React best practices
- Keep components focused and small

### Code Style

- 2 spaces for indentation
- Single quotes for strings
- Semicolons required
- Use ESLint and fix warnings

```bash
# Run linter
npm run lint
```

### File Organization

```
src/
├── main.ts              # Electron main process
├── preload.ts          # Preload script
├── services/           # Business logic
│   ├── ContractAnalyzer.ts
│   └── DatabaseService.ts
└── renderer/           # React app
    ├── components/     # React components
    ├── App.tsx        # Main app
    └── index.tsx      # Entry point
```

### Naming Conventions

- **Files**: PascalCase for components, camelCase for utilities
- **Components**: PascalCase (e.g., `AnalyzeTab.tsx`)
- **Variables**: camelCase (e.g., `selectedFile`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_TIMEOUT`)
- **Interfaces**: PascalCase with 'I' prefix optional (e.g., `AnalysisResult`)

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test
npm test -- AnalyzeTab
```

### Writing Tests

- Write tests for new features
- Maintain test coverage above 80%
- Use meaningful test descriptions
- Test edge cases and error conditions

## Documentation

### Code Documentation

- Add JSDoc comments for functions
- Explain complex logic
- Document public APIs
- Keep comments up-to-date

Example:
```typescript
/**
 * Analyzes a contract using AI and returns structured results
 * @param fileBuffer - The contract file as a buffer
 * @param fileName - Name of the file for reference
 * @returns Promise resolving to analysis results
 * @throws Error if API key is not configured or analysis fails
 */
async analyzeContract(fileBuffer: Buffer, fileName: string): Promise<AnalysisResult>
```

### User Documentation

- Update README.md for feature changes
- Update USER_GUIDE.md for UI changes
- Add examples and screenshots
- Keep installation guide current

## Commit Message Guidelines

Use conventional commits format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting, missing semicolons, etc.
- `refactor`: Code restructuring
- `perf`: Performance improvement
- `test`: Adding tests
- `chore`: Maintenance, dependencies

**Example**:
```
feat(analysis): add support for DOCX files

Implemented DOCX parsing using mammoth library.
Added error handling for corrupted files.

Closes #123
```

## Review Process

1. **Automated Checks**: Must pass before review
   - Linting
   - Type checking
   - Tests
   - Build

2. **Code Review**: At least one approval required
   - Functionality
   - Code quality
   - Performance
   - Security

3. **Testing**: Reviewers test manually
   - Feature works as described
   - No regressions
   - UI/UX is acceptable

4. **Merge**: After approval and passing checks

## Release Process

1. Version bump (semantic versioning)
2. Update CHANGELOG.md
3. Create release tag
4. Build installers
5. Publish release
6. Announce update

## Project Structure

```
ai-contract-analyzer/
├── .github/              # GitHub workflows, templates
├── assets/              # Icons, images
├── dist/                # Compiled code (gitignored)
├── out/                 # Built installers (gitignored)
├── src/                 # Source code
│   ├── main.ts         # Electron main
│   ├── preload.ts      # Preload script
│   ├── services/       # Business logic
│   └── renderer/       # React app
├── tests/              # Test files
├── package.json        # Dependencies
├── tsconfig.json       # TypeScript config
├── webpack.config.js   # Webpack config
├── forge.config.js     # Electron Forge config
└── README.md          # Main documentation
```

## Key Technologies

- **Electron**: Desktop app framework
- **React**: UI framework
- **TypeScript**: Type-safe JavaScript
- **Material-UI**: Component library
- **SQLite**: Local database
- **Anthropic Claude**: AI engine
- **Webpack**: Module bundler

## Getting Help

- **Questions**: Open a discussion on GitHub
- **Issues**: Create an issue with details
- **Real-time**: Join our community chat (coming soon)

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Thanked in the community

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to AI Contract Analyzer! 🎉
