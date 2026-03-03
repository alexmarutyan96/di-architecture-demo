# Contributing to DI Architecture Demo

First off, thank you for considering contributing to this project! 🎉

## How Can I Contribute?

### Reporting Bugs 🐛

If you find a bug, please create an issue with:
- A clear title and description
- Steps to reproduce the behavior
- Expected behavior
- Screenshots if applicable
- Your environment (OS, Node version, etc.)

### Suggesting Features 💡

Feature suggestions are welcome! Please:
- Check if the feature has already been suggested
- Provide a clear use case
- Explain how it relates to DI patterns
- Consider if it fits the project's scope

### Pull Requests 🔀

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
   - Follow the existing code style
   - Add tests for new features
   - Update documentation
4. **Run tests**
   ```bash
   pnpm test
   ```
5. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```
6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

## Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow existing naming conventions
- Use functional components and hooks
- Keep components small and focused
- Write descriptive variable names

### Testing

- Write tests for all new features
- Aim for high test coverage
- Use the provided testing utilities
- Follow AAA pattern (Arrange, Act, Assert)

### Project Structure

```
src/
├── util/           # Shared utilities
├── features/       # Feature modules
│   └── featureName/
│       ├── model/  # Business logic
│       └── ui/     # UI components
```

### Commit Messages

Use clear, descriptive commit messages:
- `feat: add new feature`
- `fix: resolve bug in component`
- `docs: update README`
- `test: add tests for feature`
- `refactor: improve code structure`

## Questions?

Feel free to open an issue for any questions about contributing!

---

Thank you for your contributions! 🙏
