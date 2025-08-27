Book Finder

Overview
Book Finder is a web application that allows users to search for books easily using the Open Library API. This app was created to meet the needs of college students like Alex, who want a fast, simple way to find book details and covers.

The application is built using React and deployed on GitHub Pages.

Live Demo
Access the live app here: https://Godi1024.github.io/book-finder/

Features
- Search for books by title.
- Displays book information including title, author, and cover image.
- Responsive design for desktop and mobile devices.
- Handles errors gracefully, showing messages if no results are found.

Tech Stack
- Frontend: React
- Styling: CSS
- API: Open Library Search API
- Deployment: GitHub Pages

Installation (Local Setup)
To run this project locally:

1. Clone the repository:
git clone https://github.com/Godi1024/book-finder.git

2. Navigate to the project directory:
cd book-finder

3. Install dependencies:
npm install

4. Start the development server:
npm start

The app will open in your browser at http://localhost:3000.

Deployment
The project is deployed using GitHub Pages:
npm run deploy

How It Works
1. User enters a book title in the search field.
2. The app fetches data from the Open Library API:
   https://openlibrary.org/search.json?title={bookTitle}
3. Displays results dynamically with book cover, title, and author.

ChatGPT Work 
The development process, problem-solving approach, and API handling were guided using ChatGPT.
Link to ChatGPT conversation: [https://chatgpt.com/share/68af5380-81c4-8008-9cf3-37427e867871]

Author
- Vinesh Godishala
- Email: guptavinesh1024@gmail.com
