# Frontend - Notes & User Manager 📝

A beautiful and modern React frontend for managing notes and users with a responsive design and smooth animations.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation
```bash
cd frontend
npm install
```

### Running the Application
```bash
npm start
```

The frontend will open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## 📋 Features

### Dashboard 📊
- View statistics (Total Notes, Total Users)
- See recent notes at a glance
- Quick action buttons for creating notes and managing users
- Real-time stats updates

### Notes Management 📝
- **Create Notes**: Add new notes with title and content
- **Edit Notes**: Modify existing notes
- **Delete Notes**: Remove notes you no longer need
- **Assign to Users**: Link notes to specific users
- **Date Tracking**: See when each note was created

### Users Management 👥
- **Create Users**: Add new users with name and email
- **Edit Users**: Update user information
- **Delete Users**: Remove users from the system
- **User List**: View all users in a nice table format

## 🎨 Design Features

- **Modern UI**: Clean and intuitive interface
- **Gradient Colors**: Beautiful purple-blue gradient theme
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Fade-in effects and hover transitions
- **Attractive Cards**: Glass-morphism style components
- **User-Friendly Forms**: Clear input fields with validation

## 📱 Pages

### 1. Dashboard (`/`)
Overview of your entire system with statistics and recent notes.

### 2. Notes (`/notes`)
Full-featured notes management with a form on the left and notes list on the right.

### 3. Users (`/users`)
User management with creation form and a comprehensive user table.

## 🔌 API Integration

The frontend connects to your backend at:
```
http://localhost:5000
```

### API Endpoints Used:
- `GET /api/notes` - Fetch all notes
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note
- `GET /api/users` - Fetch all users
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user

## 🛠️ Tech Stack

- **React** 18.2.0 - UI library
- **React Router DOM** 6.15.0 - Navigation
- **Axios** 1.5.0 - HTTP client for API calls
- **CSS3** - Styling with gradients and animations

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── Dashboard.js
│   │   ├── NotesPage.js
│   │   └── UsersPage.js
│   ├── styles/
│   │   ├── Dashboard.css
│   │   ├── NotesPage.css
│   │   └── UsersPage.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎯 How to Use

### Creating a Note:
1. Go to the **Notes** tab
2. Fill in the title and content
3. Optionally select a user
4. Click "Create Note"

### Creating a User:
1. Go to the **Users** tab
2. Enter name and email
3. Enter a password
4. Click "Add User"

### Editing or Deleting:
1. Click the **Edit** button to modify (Notes/Users)
2. Click the **Delete** button to remove

## 🎨 Customization

You can customize colors by editing the CSS files:
- Main gradient color: Update `#667eea` and `#764ba2` in CSS files
- Button colors: Modify the `.btn-primary`, `.btn-edit`, `.btn-delete` classes
- Background: Change the linear-gradient in `.app-container`

## 🐛 Troubleshooting

### Port Already in Use:
If port 3000 is already in use, React will ask to use a different port. Type `Y` to accept.

### CORS Issues:
Make sure your backend is running and the `proxy` in `package.json` matches your backend URL.

### API Connection Failed:
Check that:
- Backend server is running on port 5000
- Backend endpoints match the API paths in the code

## 📦 Available Scripts

- `npm start` - Run development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from create-react-app (one-way operation)

## 🚀 Deployment

To deploy to production:
1. Run `npm run build`
2. Upload the `build/` folder to your hosting service
3. Configure your backend URL in the API calls

## 📝 License

Built with ❤️ for learning purposes

---

**Happy Coding! 🎉**
