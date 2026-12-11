\# Customer Support Ticket Management System



A REST API-based backend application for managing customer

support tickets, developed using Python, Flask and MySQL.



\## Overview



This project provides a centralized system for creating,

tracking, assigning, updating and deleting customer support

tickets through REST APIs.



\## Features



\- Create customer support tickets

\- Retrieve all customer support tickets

\- Update ticket status

\- Assign tickets to support agents

\- Manage ticket priorities

\- Delete support tickets

\- Input validation and error responses

\- Database integration using MySQL

\- Environment-based database configuration



\## Technologies Used



\- Python

\- Flask

\- MySQL

\- REST API

\- MySQL Connector

\- Python Dotenv

\- Git and GitHub



\## System Architecture



Client → Flask REST API → MySQL Database



\## API Endpoints



| Method | Endpoint | Description |

|--------|----------|-------------|

| GET | / | Application status |

| GET | /tickets | Retrieve all tickets |

| POST | /tickets | Create a ticket |

| PATCH | /tickets/{id}/status | Update ticket status |

| PATCH | /tickets/{id}/assign | Assign support agent |

| DELETE | /tickets/{id} | Delete a ticket |



\## Project Structure



\- app.py - Flask application and REST APIs

\- database.py - MySQL database connection

\- schema.sql - Database schema

\- requirements.txt - Python dependencies

\- .env.example - Environment configuration template

\- .gitignore - Excluded private and temporary files



\## Installation and Setup



1\. Clone the repository.

2\. Create a Python virtual environment.



```cmd

python -m venv venv

venv\\Scripts\\activate

pip install -r requirements.txt

```



3\. Install and configure MySQL Server.

4\. Run schema.sql using a MySQL administrator account.

5\. Create a dedicated application database user.



```sql

CREATE USER 'ticket\_user'@'localhost'

IDENTIFIED BY RANDOM PASSWORD;



GRANT SELECT, INSERT, UPDATE, DELETE

ON customer\_support\_db.\*

TO 'ticket\_user'@'localhost';

```



6\. Copy .env.example to .env and configure your credentials.

7\. Run the application.



```cmd

python app.py

```



8\. Access the API at:



http://127.0.0.1:5000



\## Testing



The REST APIs were manually tested using PowerShell

and browser-based GET requests.



\## Security



\- Parameterized SQL queries

\- Dedicated database user

\- Environment variables for database credentials

\- Git ignore rules for sensitive files

\- Basic input validation



\## Project Status



Completed core backend functionality for local development.

Authentication and production deployment are future enhancements.



\## Author



Amogh Venkatesh Prasad K S



Computer Science Engineering Graduate



GitHub: https://github.com/amoghks-5323



LinkedIn: https://www.linkedin.com/in/amoghks5323



\## Project Type



Personal Backend Development Portfolio Project

## Frontend Dashboard

SupportDesk provides a responsive customer support
dashboard integrated with Flask REST APIs and MySQL.

### Dashboard Features

- Real-time ticket statistics
- Create and manage customer support tickets
- Search and filter tickets
- Priority classification
- Ticket status management
- Agent assignment
- Ticket deletion with confirmation
- Interactive status distribution chart
- Priority breakdown analytics
- Responsive user interface

## Application Screenshots

### Support Dashboard

![Dashboard](screenshots/dashboard.png)

### Create New Ticket

![Create Ticket](screenshots/create-ticket.png)

### Ticket Management

![Ticket Management](screenshots/ticket-management.png)

## Full-Stack Architecture

Browser (HTML, CSS, JavaScript)
          |
       REST API
          |
    Python / Flask
          |
    MySQL Database

## Frontend Technologies

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API
- CSS Grid and Flexbox
- Responsive Web Design

## Launch the Dashboard

Start the Flask application:

    python app.py

Open the following URL in your browser:

    http://127.0.0.1:5000/

## Future Enhancements

- User authentication and authorization
- Role-based access control
- Email notifications
- Ticket history and audit logs
- Docker containerization
- AWS cloud deployment

