# Registration Form

A robust and user-friendly registration form built with **React**, **React Hook Form**, and **Yup**. This project demonstrates modern form handling, client-side validation, and responsive UI design.

## Features

- ** Advanced Validation**: Real-time validation using **Yup** schema.
  - Full Name: Required, min 3 characters.
  - Email: Required, valid email format check.
  - Password: Required, min 8 characters, must include a number.
  - Confirm Password: Must match the password field.
  - Terms & Conditions: Mandatory checkbox acceptance.
- ** Performance**: Built with **React Hook Form** for minimal re-renders and optimal performance.

## Tech Stack

- **Framework**: [React](https://react.dev/) (Vite)
- **Form Management**: [React Hook Form](https://react-hook-form.com/)
- **Validation Schema**: [Yup](https://github.com/jquense/yup)
- **Resolver**: [@hookform/resolvers](https://github.com/react-hook-form/resolvers)

## Project Structure

```text
src/
├── components/
│   └── RegisterForm.jsx
│   └── RegisterForm.css
├── Validations/
│   └── RegisterSchema.js
├── App.jsx
└── main.jsx
```

## Author

Somaiya Noori
