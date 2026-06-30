# Online Course Registration Form

A simple React.js application that allows students to register for an online course by filling out a registration form. After successful submission, the entered details are displayed on a confirmation page.

---

## 📌 Features

- Student registration form
- Input fields for:
  - First Name
  - Last Name
  - Email Address
  - Date of Birth
  - Phone Number
- Course selection using a dropdown
- Preferred course duration selection using radio buttons
- Form validation using HTML5 required fields
- Displays registration details after successful submission
- Responsive and clean user interface

---

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6)
- JSX
- CSS3
- Vite

---

## 📁 Project Structure

```
src/
│── App.jsx
│── App.css
│── CourseRegistrationForm.jsx
│── DisplayDetails.jsx
│── index.css
│── main.jsx
```

---

## 🚀 Installation

1. Clone the repository

```bash
git clone <repository-url>
```

2. Navigate to the project folder

```bash
cd project-folder
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

5. Open the application in your browser

```
http://localhost:5173
```

---

## 📋 How It Works

1. The user enters personal information.
2. Selects the desired course.
3. Chooses the preferred course duration.
4. Clicks **Apply To Enroll**.
5. The application stores the form data using React's `useState`.
6. After submission, the registration details are displayed on a confirmation page.

---

## 📂 Components

### App.jsx
- Main component of the application.
- Maintains the registration data using React state.
- Conditionally renders either the registration form or the confirmation page.

### CourseRegistrationForm.jsx
- Contains the registration form.
- Handles user input using controlled components.
- Sends the form data to the parent component after submission.

### DisplayDetails.jsx
- Displays all submitted student details.
- Shows a registration success message.

---

## 🎯 Available Courses

- ReactJS
- Java
- Python
- Data Science

---

## 📸 Output

### Registration Form
- User enters registration details.

### Registration Successful
- Displays:
  - First Name
  - Last Name
  - Email
  - Date of Birth
  - Phone Number
  - Selected Course
  - Course Duration

---

## 🔮 Future Enhancements

- Form validation using React Hook Form
- Backend integration
- Database storage
- Edit registration details
- Reset form functionality
- Responsive design improvements

---

## 👨‍💻 Author

Developed as a React.js learning project to demonstrate:
- React Components
- Props
- State Management (`useState`)
- Event Handling
- Conditional Rendering
- Controlled Forms

---
