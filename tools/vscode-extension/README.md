# APort VS Code Extension

VS Code extension for APort policy development, verification, and agent testing.

## Features

- **Verify Policy** — Validate your APort policy JSON against the APort API
- **Test Agent** — Fetch and inspect agent passport information
- **Create Policy** — Generate a new policy template with one click
- **Snippets** — `aport-policy` and `aport-context` snippets for quick authoring
- **Syntax Highlighting** — Custom grammar for APort policy files

## Installation

```bash
cd tools/vscode-extension
npm install
npm run compile
```

Then package and install:
```bash
npx @vscode/vsce package
code --install-extension aport-vscode-0.1.0.vsix
```

## Configuration

| Setting | Default | Description |
|---------|---------|-------------|
| `aport.apiBaseUrl` | `https://api.aport.io` | APort API base URL |
| `aport.apiKey` | _(empty)_ | Optional API key for authenticated requests |

## Commands

| Command | Description |
|---------|-------------|
| `APort: Verify Policy` | Validate the active JSON policy file |
| `APort: Test Agent Passport` | Enter an agent ID to view its passport |
| `APort: Create Policy Template` | Create a new policy JSON template |

## Snippets

- Type `aport-policy` in a JSON file to insert a full policy template
- Type `aport-context` to insert a context condition block

## License

MIT
