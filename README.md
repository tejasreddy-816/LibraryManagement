\# Library Management System



\## Project Overview



The Library Management System is a web-based application developed to manage library books, members, book issuing, and returns.



The application provides an easy-to-use interface for managing library operations and maintaining book availability records.



\## Features



\### 1. Dashboard

\- Display total number of books.

\- Display total registered members.

\- Display total book issues.

\- Display overdue book count.



\### 2. Book Management

\- Add new books.

\- View all books.

\- Update book information.

\- Delete books.

\- Search books by title, author, ISBN, and category.

\- Track total and available copies.



\### 3. Member Management

\- Register new members.

\- View member details.

\- Update member information.

\- Delete members.

\- Search members by name, email, and phone number.



\### 4. Book Issue Management

\- Issue books to registered members.

\- Set issue dates and due dates.

\- Return issued books.

\- Automatically update available book copies.

\- Track issued, returned, and overdue books.

\- Search issue records by book, member, issue ID, and status.



\## Technologies Used



\### Frontend

\- React.js

\- Vite

\- JavaScript

\- HTML

\- CSS

\- Axios

\- React Router

\- Lucide React



\### Backend

\- Node.js

\- Express.js

\- MySQL2

\- REST API

\- CORS

\- dotenv



\### Database

\- MySQL



\## Project Structure



```text

LibraryManagement/

├── backend/

│   ├── config/

│   ├── controllers/

│   ├── models/

│   ├── routes/

│   ├── middleware/

│   ├── .env

│   ├── server.js

│   └── package.json

│

├── frontend/

│   ├── src/

│   │   ├── components/

│   │   ├── pages/

│   │   ├── services/

│   │   ├── App.jsx

│   │   └── App.css

│   ├── package.json

│   └── index.html

│

└── README.md

```



\## Database Structure



Database Name: `library\_management`



\### Tables



\*\*1. books\*\*

\- id

\- title

\- author

\- isbn

\- category

\- publisher

\- publication\_year

\- total\_copies

\- available\_copies



\*\*2. members\*\*

\- id

\- first\_name

\- last\_name

\- email

\- phone

\- address

\- membership\_date



\*\*3. book\_issues\*\*

\- id

\- book\_id

\- member\_id

\- issue\_date

\- due\_date

\- return\_date

\- status



\## Installation and Setup



\### Prerequisites

\- Node.js

\- npm

\- MySQL Server

\- Visual Studio Code



\### 1. Clone the Repository



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

cd LibraryManagement

```



\### 2. Setup Database



Create the MySQL database:



```sql

CREATE DATABASE library\_management;

```



Create the books, members, and book\_issues tables using the SQL definitions in the project.



\### 3. Setup Backend



```bash

cd backend

npm install

```



Configure the `.env` file:



```env

DB\_HOST=localhost

DB\_USER=root

DB\_PASSWORD=your\_mysql\_password

DB\_NAME=library\_management

DB\_PORT=3306

PORT=5001

```



Start the backend:



```bash

npm start

```



Backend URL:



`http://localhost:5001`



\### 4. Setup Frontend



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Frontend URL:



`http://localhost:5173`



Note: Vite may use another available port if port 5173 is occupied.



\## API Endpoints



\### Books



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/books | Get all books |

| GET | /api/books/:id | Get book by ID |

| POST | /api/books | Add a book |

| PUT | /api/books/:id | Update a book |

| DELETE | /api/books/:id | Delete a book |



\### Members



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/members | Get all members |

| GET | /api/members/:id | Get member by ID |

| POST | /api/members | Add a member |

| PUT | /api/members/:id | Update a member |

| DELETE | /api/members/:id | Delete a member |



\### Book Issues



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/issues | Get all issue records |

| GET | /api/issues/:id | Get issue by ID |

| POST | /api/issues | Issue a book |

| PUT | /api/issues/:id/return | Return a book |

| DELETE | /api/issues/:id | Delete an issue record |



\## Running the Application



1\. Start the MySQL server.

2\. Start the backend server.

3\. Start the frontend development server.

4\. Open the frontend URL in a browser.

5\. Manage books, members, and book issue records.



\## Project Outcome



The Library Management System provides a centralized platform for managing library operations, tracking book availability, maintaining member information, and monitoring book issue and return records.



