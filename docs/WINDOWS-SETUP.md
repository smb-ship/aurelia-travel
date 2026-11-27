# Windows setup, step by step

## 1. Install the tools (once)
1. Go to https://nodejs.org and download the **LTS** version. Run the installer, click Next through every step.
2. Go to https://code.visualstudio.com and install VS Code (optional but recommended).
3. Restart your computer.

## 2. Unzip the project
Right-click `aurelia-travel.zip` → **Extract All…** → choose `C:\Projects` → Extract.
You should now have `C:\Projects\aurelia-travel\package.json`.

## 3. Open a terminal in the folder
- Open VS Code → **File → Open Folder** → select `C:\Projects\aurelia-travel`.
- Press **Ctrl + `** (backtick) to open the terminal. (Or: open the folder in File Explorer, click the address bar, type `cmd`, press Enter.)

## 4. Install and run
Type these one at a time, pressing Enter after each:
```
node -v
npm install
npm run dev
```
`node -v` should print a version number. `npm install` takes 1–3 minutes. When `npm run dev` says **Local: http://localhost:4321/**, open that address in your browser. Press **Ctrl + C** in the terminal to stop.

## 5. Edit something (try it)
Open `src\data\site.ts`, change `tagline` text, press **Ctrl + S** to save. The browser refreshes itself.

## 6. Check everything
Run `npm run build`. If it ends with "Complete!", the site is ready for deployment. Then `npm run preview` to test the production version.

## 7. Test checklist
- Click every menu item and the mobile menu (narrow the browser window).
- Destinations: type "Japan", click region buttons.
- Stays: use the type and price buttons.
- Open a gallery image and use the arrows.
- Contact: submit empty (you see errors), then fill correctly (you see confirmation).

## Troubleshooting
- "npm is not recognised": restart the computer after installing Node.
- Port busy: run `npm run dev -- --port 4400`.
- Strange install errors: delete the `node_modules` folder and `package-lock.json`, run `npm install` again.
