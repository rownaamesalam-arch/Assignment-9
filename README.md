# Assignment 9: Sticky Notes API

This project is a RESTful API for a Sticky Notes application built with Node.js, Express, and MongoDB (Mongoose).

## Features

### User Management
- **Signup**: Register a new user with hashed password and encrypted phone number.
- **Login**: Authenticate user and return a JWT (expires in 1 hour).
- **Update User**: Update logged-in user information (excluding password).
- **Delete User**: Remove the logged-in user.
- **Get User Profile**: Retrieve data for the logged-in user.

### Note Management
- **Create Note**: Add a new note for the logged-in user.
- **Update Note**: Update a specific note (owner only).
- **Replace Note**: Replace an entire note document (owner only).
- **Update All Titles**: Update the title of all notes for the logged-in user.
- **Delete Note**: Remove a specific note (owner only).
- **Paginated List**: Retrieve notes with pagination and sorting (descending order by `createdAt`).
- **Get by ID**: Retrieve a specific note by ID (owner only).
- **Get by Content**: Search for a note by its content.
- **Notes with User Info**: Retrieve notes with selected user information (`email`).
- **Aggregate Search**: Use MongoDB aggregation to search notes by title and include user details.
- **Delete All Notes**: Remove all notes belonging to the logged-in user.

## Technical Details
- **Folder Structure**: Follows a clean MVC pattern.
- **Security**: 
  - Password hashing using `bcryptjs`.
  - Phone number encryption using `crypto-js` (AES).
  - Authentication via JWT.
- **Validation**:
  - Custom validator for Note title (ensures not entirely uppercase).
  - Age validation (between 18 and 60).
  - Email uniqueness check.

## Setup
1. Install dependencies: `npm install`
2. Configure environment variables in `.env`:
   ```
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ENCRYPTION_KEY=your_encryption_key
   ```
3. Start the server: `npm start`

## Bonus
The solution for the "Longest Common Prefix" problem on LeetCode is located in `bonus.js`.
