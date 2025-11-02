# Ressl Assignment

A simple **Model Context Protocol (MCP)** server built with **Node.js** and **TypeScript**.  
This server implements a custom tool that searches for a **specified keyword within a file**.

---

## Installation

```bash
# Clone the repository
git clone https://github.com/Mihan786Chistie/ressl_assignment.git
cd ressl_assignment

# Install dependencies
npm install
```
---

## Run

```bash
# Build
npm run build

# Start server
node build/server.js

# Start MCP Inspector
npx @modelcontextprotocol/inspector

# Upload text file
curl -F "file=@.\test.txt" http://localhost:4000/upload
```
In **MCP Inspector**, follow these steps:

1. **Command:** `node`  
2. **Arguments:** `build/index.js`  
3. Press **Connect**  
4. Select the **file_search** tool  
5. Enter:  
   - **keyword** → the word you want to search  
   - **file path** → the path you received after uploading the file  
6. Press **Run**

The tool will search the uploaded file and return the matching lines
