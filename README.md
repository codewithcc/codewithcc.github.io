# Deploying My Static Website to GitHub Pages

This project is a simple static website that I deployed using GitHub Pages. The process is quick, requires no servers, and lets you host static files (HTML, CSS, JS, images) directly from a GitHub repository.

## 🚀 Deployment Steps
### 1. Create a GitHub Repository

I created a new repository on GitHub and named it based on the project.
Inside the repository, I placed all my website files such as:

```bash
index.html
style.css
JavaScript files
Any additional assets
```

### 2. Push Project Files

I added and pushed my code to the repository:

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 3. Enable GitHub Pages

In the GitHub repo:

- Went to Settings
- Scrolled down to Pages
- Under Build and deployment, selected:
- Source: Deploy from branch
- Branch: main
- Folder: /root (or /docs if your files are inside a docs folder)

After saving, GitHub Pages generated a live link.

### 4. Access the Live Website

Once GitHub finished building, the site became available at:
```bash
https://<username>.github.io/<repository-name>/
```
If index.html exists at the root, GitHub Pages serves it automatically.

### 5. Updates to the Website

Any time I update the project:
```bash
git add .
git commit -m "Update site"
git push
```

GitHub Pages redeploys the changes automatically.
```bash
📁 Folder Structure I Used
/
├── index.html
├── style.css
├── script.js
└── assets/
```

💡 Notes

Ensure index.html is at the root or inside /docs depending on what folder you choose.
GitHub Pages only supports static websites—no backend code.
Custom domain support is available via DNS setup.

🌐 Live Demo

Once deployed, the website is accessible publicly through the GitHub Pages link.

[https://codewithcc.github.io](https://codewithcc.github.io)