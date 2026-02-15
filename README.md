# To-Do List — Simple Task Tracker

A lightweight, responsive To‑Do List web app for adding, removing, filtering and persisting tasks in the browser.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 📸 Project Preview

![To Do List](FinalUI.PNG)


## Features

- Add / remove tasks
- Filter tasks by text
- Undo delete (temporary)
- Keyboard support for quick entry and navigation
- Persistent storage using LocalStorage
- Responsive UI (mobile → desktop)
- Accessible focus and keyboard interactions

## Sections

- Header / App title
- Task input and add button
- Task list with controls (complete, delete)
- Filter/search control

## Project Structure

```
To Do List/
├── index.html           # Main app page
├── css/
│   ├── all.min.css      # Icons (optional)
│   ├── normalize.css    # CSS reset
│   └── toDoList.css     # App styles
├── js/
│   └── main.js          # App logic (add/remove/filter/storage)
├── webfonts/            # Optional font files
└── README.md            # This file
```

## Technologies Used

- HTML5 — semantic structure
- CSS3 — responsive layout and styling
- Vanilla JavaScript — DOM handling and LocalStorage

## CSS Variables

The app styles use CSS custom properties in `css/toDoList.css` for easy theming (colors, spacing, and sizes).

## Getting Started

1. Clone or download the repository.
2. Open `index.html` in your browser, or serve the folder with a static server:

```bash
python -m http.server 8000
# or
npx http-server -p 8000
```

3. Open `http://localhost:8000` in your browser (if using a server).

## Customization

- Change colors and spacing in `css/toDoList.css` root variables.
- Modify task markup in `index.html` to add new task fields (due date, priority).
- Extend `js/main.js` to support categories, drag & drop, or sync with a backend.

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Edge (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 991px
- Desktop: ≥ 992px

## Dependencies

- None required — only static assets. Optional: `css/all.min.css` for icon fonts.

## Credits

Built by me — please refer to the original listing or author for usage terms.

## License

Add a LICENSE file if you plan to publish this project (e.g., MIT).

## Contributing

Contributions are welcome. Typical workflow:

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Open a Pull Request

## Contact

Open an issue in the repository for questions or feature requests.

---

Made with ❤️ by Amr Khaled