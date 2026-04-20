# InstaApp

Inspired by Instagram, this app built with **React** and **Firebase**, implementing features like user authentication, posts, stories, friends, chats, and real-time updates.

---

## 🛠️ Technologies Used

* **Frontend:** React.js, Redux Toolkit, React Router
* **Backend / Database:** Firebase (Authentication, Firestore, Storage)
* **UI / Styling:** CSS, React Hot Toast for notifications
* **State Management:** Redux with `createAsyncThunk` for async actions

---

## ⚡ Features

### Authentication

* Signup and Login with **Email & Password**
* Input validations and error handling for existing users
* Logout functionality
* Protected & Public routes based on authentication

### Posts

* Create, edit, delete posts
* Add, like, delete comments
* Display all user posts on homepage and personal posts on "MyPosts" page
* Post CRUD operations managed via Redux and Firebase

### Friends

* Add, cancel, accept, and reject friend requests
* Display pending friend requests count
* Unfriend functionality
* Store friend state and request status in Redux

### Chat

* Real-time chatting with friends
* Only accessible between friends
* Delete messages
* Mark messages as read/unread
* Redux integrated with `subscribeToMessages` for real-time UI updates

### Stories

* Create and display user stories
* Delete own story
* Display all stories and specific user story
* Track and display the number of views per story

---

## 📂 Project Structure

```
src/
 ├─ components/        # Reusable UI components
 ├─ features/          # Feature-based folders (posts, friends, chat, auth, stories)
 ├─ routes/            # Router, ProtectedRoutes, PublicRoutes, RootLayout
 ├─ services/          # API services for auth, posts, friends, chat, stories
 ├─ store/             # Redux store and slices
 ├─ App.js
 └─ index.js
```

---

## 🚀 Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/instagram-clone.git
cd instagram-clone
```

2. Install dependencies:

```bash
npm install
```

3. Setup Firebase:

   * Create a Firebase project and enable Authentication, Firestore, and Storage.
   * Add your Firebase configuration to a `.env` file:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

4. Start the project:

```bash
npm run dev
```

---

## Database Design
---
![ERD Diagram](frontend/public/erd.png)

---
