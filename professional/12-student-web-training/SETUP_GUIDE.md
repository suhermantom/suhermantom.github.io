# Setup Guide for Absolute Beginners (Windows & macOS)
**Complete this 40–60 minute checklist before starting Session 1 or Session 2.**

> You do **not** need to understand these tools yet. Think of them like installing Word before writing a letter. Each one has a plain-English purpose below.

## What you are installing

| # | Tool | Plain-English purpose | Required? |
| :-- | :--- | :--- | :--- |
| 1 | **A modern web browser** (Chrome, Edge, or Firefox) | View your site | Required |
| 2 | **GitHub account** | Free home for your website | Required |
| 3 | **Typst account** (typst.app) | Turn your CV text into a beautiful PDF, in the browser | Required |
| 4 | **VS Code** *or* **Antigravity IDE** | A "smart notepad" for editing website files | Required (pick one) |
| 5 | **VS Code extensions** | Colour-coding + Typst preview + live website preview | Strongly recommended |
| 6 | **Git + Git Bash** | A terminal and version-control tool | Recommended (needed for Python commands and the bonus Git workflow) |
| 7 | **Python 3** | Runs the photo optimizer and the offline preview server | Recommended |
| 8 | **Pillow** (Python library) | The part of Python that resizes photos | Recommended |
| 9 | **Typst CLI** | Compile CVs on your own computer | Optional |

> **Minimum path (if short on time):** items 1, 2, 3, and 4. You can still finish both sessions using browser-only tools ([squoosh.app](https://squoosh.app) for photos, drag-and-drop for GitHub).

---

## Step 1. Create your free accounts (10 min)
1. **GitHub:** go to <https://github.com/signup>. Pick a username carefully. It becomes your website address: `https://<username>.github.io`. Use something professional (for example `suhermantom`, not `xX_gamer_Xx`). Verify your email.
2. **Typst:** go to <https://typst.app> and sign up (free).
3. Write down your GitHub username: ______________________

![GitHub signup page](./presentation/screenshots/install-github-signup.png)

## Step 2. Install an editor: VS Code **or** Antigravity IDE (10 min)
Pick **one**. Both work the same for this workshop.

![VS Code download page](./presentation/screenshots/install-vscode-download.png)

**Option A: VS Code (most common)**
1. Go to <https://code.visualstudio.com> and click **Download**.
2. **Windows:** run the installer. Tick **"Add to PATH"** and **"Add 'Open with Code' action"**, then Next, Install.
   **Mac:** open the download, drag **Visual Studio Code** into **Applications**.
3. Open it. A welcome page means success.

**Option B: Antigravity IDE**
1. Download Antigravity from its official site and run the installer. Sign in with your Google account if asked.
2. It looks and behaves like VS Code, and it includes an AI assistant you can ask for help ("how do I change the title?"). Extensions are installed the same way (Step 3). If an extension is not found, use VS Code instead.

**Test:** File, then Open Folder, then choose the `student-starter-template` folder. You should see `index.html` in the left sidebar. Click it and you should see coloured text.

## Step 3. Install 3 extensions (5 min)
In the editor, click the **Extensions** icon (four squares on the left sidebar, or `Ctrl + Shift + X` / `Cmd + Shift + X`). Search and click **Install** for each:

| Search for | Publisher | Why |
| :--- | :--- | :--- |
| **Tinymist Typst** | Myriad-Dreamin | Edit and preview your CV |
| **Live Server** | Ritwick Dey | Right-click `index.html`, then **Open with Live Server** to see your site update as you type |
| **Prettier** *(optional)* | Prettier | Tidies your code |

![VS Code extensions view showing Tinymist Typst and Live Server](./presentation/screenshots/install-vscode-extensions.png)

## Step 4. Install Git and Git Bash (10 min)

![Git Bash and Python download pages with PATH reminder](./presentation/screenshots/install-gitbash-python.png)
**Windows**
1. Go to <https://git-scm.com/download/win>. The download starts automatically.
2. Run the installer. **Click Next on every screen** (defaults are fine). This installs **Git Bash**, a terminal window where you type commands.
3. **Test:** press the Windows key, type **Git Bash**, open it, and type:
   ```bash
   git --version
   ```
   You should see something like `git version 2.4x.x`.

**macOS**
1. Open **Terminal** (press `Cmd + Space`, type Terminal).
2. Type `git --version` and press Enter. If a popup asks to install **Command Line Developer Tools**, click **Install** and wait. (Mac has no "Git Bash". Terminal does the same job.)

**One-time identity setup (both)** (use your own name and email):
```bash
git config --global user.name "Mukhamad Suhermanto"
git config --global user.email "msuherma@purdue.edu"
```

### Terminal survival kit (3 commands)
| Command | Meaning |
| :--- | :--- |
| `pwd` | Where am I? |
| `ls` | What is in this folder? |
| `cd foldername` | Go into a folder (`cd ..` goes back up) |

Tip: In a Windows folder, right-click on empty space, then **Open Git Bash here**.

## Step 5. Install Python (10 min)
**Windows**
1. Go to <https://www.python.org/downloads/> and click the yellow **Download Python 3.x** button.
2. Run the installer. **IMPORTANT: tick "Add python.exe to PATH" at the bottom of the first screen**, then **Install Now**.
3. **Test** (open a *new* Git Bash or PowerShell window):
   ```bash
   python --version
   ```
   Expect `Python 3.x.x`. If you get "not found", re-run the installer, choose **Modify**, and tick PATH. On Git Bash, you can also try `py --version`.

**macOS**
1. Download the macOS installer from the same page and run it (or `brew install python` if you use Homebrew).
2. **Test** in Terminal: `python3 --version`. **On Mac, use `python3` and `pip3` wherever this guide says `python` and `pip`.**

## Step 6. Install the Pillow library (2 min)
A "library" is a ready-made toolbox that Python can use. Pillow handles images.
```bash
python -m pip install pillow
```
(Mac: `python3 -m pip install pillow`.) **Test:**
```bash
python -c "import PIL; print('Pillow OK', PIL.__version__)"
```
If you see `Pillow OK 11.x`, you are done. (If you see "No module named PIL", the install went to a different Python. Run the install command again using the exact same `python` word you used for the test.)

## Step 7 (optional). Typst on your own computer
Not needed if you use typst.app.
- **Windows (PowerShell):** `winget install --id Typst.Typst`
- **Mac:** `brew install typst`
- **Test and use:** `typst --version`, then `typst compile cv_student.typ Student_CV.pdf`

---

## Final check: "Am I ready?" checklist
Copy these into Git Bash / Terminal. Everything should print a version number.
```bash
git --version
python --version        # Mac: python3 --version
python -m pip show pillow   # Mac: python3 -m pip show pillow
code --version          # VS Code only; skip if you use Antigravity
```
- [ ] I can log in to github.com
- [ ] I can log in to typst.app
- [ ] My editor opens and shows the `student-starter-template` folder
- [ ] Tinymist Typst + Live Server are installed
- [ ] `git`, `python`, Pillow checks pass
- [ ] I have 6 to 10 photos ready (phone is fine, copy them to the computer)

![Git Bash terminal verification commands](./presentation/screenshots/install-terminal-verify.png)

## Your daily workflow (what we practice in class)
1. **Edit simultaneously in VS Code:** Open `student-starter-template` (`File → Open Folder`), follow `<!-- STEP -->` HTML comments and `//` Typst comments, and split panes (`Ctrl + \`) to edit `cv/cv_student.typ` (with Tinymist PDF preview) alongside `index.html`.
2. **Test in the terminal + browser:** open the terminal inside VS Code with `Ctrl + backtick` and run
   ```bash
   cd student-starter-template
   python -m http.server 8090     # Mac: python3 -m http.server 8090
   ```
   then open <http://localhost:8090>. Edit, save, refresh. Stop the server with `Ctrl + C`.
3. **Publish & revise on `github.io`:** initial upload or revision push only when the local version looks right (check the GitHub **Actions** tab for the green deployment checkmark).
4. **Big change?** Ask **Gemini** (gemini.google.com) or **GitHub Copilot Chat** (inside VS Code): paste the file or section, describe the change, ask for the full updated code, paste it back, save, and **test again**. Keep a copy of your folder first and never paste passwords.

![Simultaneous editing of Typst CV, Tinymist PDF preview, and index.html in VS Code](./presentation/screenshots/vscode-simultaneous-typst-web.png)

![VS Code integrated terminal running local preview server](./presentation/screenshots/vscode-terminal.png)

![Browser preview at localhost:8090 with 4-point pre-flight check](./presentation/screenshots/browser-localhost.png)

Screenshots of each step are in the Session 1 slides (`presentation/session1.html`).

## Try the photo tool (2 min)
1. Put 2 photos into the folder `my_photos_raw/` (inside `12-student-web-training`).
2. In Git Bash/Terminal, in the `12-student-web-training` folder:
   ```bash
   python tools/optimize_photos.py      # Mac: python3 tools/optimize_photos.py
   ```
3. You should see lines like `IMG_1234.JPG   5200 KB  ->  img_1234.webp   310 KB`. The results land in `student-starter-template/creative/web_optimized/`.

## Preview your site on your own computer
- **Easiest:** in VS Code, right-click `index.html`, then **Open with Live Server**.
- **Windows script:** right-click `test_student_site.ps1`, then **Run with PowerShell**.
- **Anywhere (Git Bash/Terminal):**
  ```bash
  cd student-starter-template
  python -m http.server 8090     # Mac: python3 -m http.server 8090
  ```
  then open <http://localhost:8090>. Press `Ctrl + C` to stop.

## Troubleshooting setup
| Symptom | Fix |
| :--- | :--- |
| `python` is not recognized (Windows) | Re-run the Python installer, Modify, tick **Add to PATH**. Close and reopen the terminal. Try `py`. |
| Windows opens the Microsoft Store when I type `python` | Settings, Apps, Advanced app settings, App execution aliases, turn off the "python" entries. Then install from python.org. |
| `pip` is not recognized | Always use `python -m pip ...` |
| `command not found: python` (Mac) | Use `python3` |
| Git Bash shows `git: command not found` | Close and reopen Git Bash. If it still fails, re-run the Git installer. |
| `code` is not recognized | Reopen the terminal. VS Code installer needs "Add to PATH" ticked. You can ignore it and open VS Code from the Start menu. |
| Mac says "app can't be opened because it is from an unidentified developer" | System Settings, Privacy and Security, **Open Anyway** |
| School/work computer blocks installs | Use the **Minimum path**: browser, GitHub, typst.app, and a basic editor like Notepad. Photos via squoosh.app. Ask the instructor. |

## Bonus (optional): publish with Git Bash instead of drag-and-drop
After you create the repo `<username>.github.io` on GitHub:
```bash
cd student-starter-template
git init
git add .
git commit -m "My first website"
git branch -M main
git remote add origin https://github.com/<username>/<username>.github.io.git
git push -u origin main --force
```
(The `--force` is safe only the first time, because the new repo only has an auto-made README. A sign-in window may pop up: log in with GitHub.) For later updates:
```bash
git add .
git commit -m "Updated my CV"
git push
```