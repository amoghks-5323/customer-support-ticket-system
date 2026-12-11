
# SupportDesk - Customer Support Ticket Management System

A full-stack customer support ticket management application developed using Python, Flask, MySQL, HTML, CSS and JavaScript.

## Overview

SupportDesk provides a centralized platform for creating, tracking, assigning, updating and deleting customer support tickets through a responsive dashboard integrated with REST APIs and MySQL.

## Features

- Responsive customer support dashboard
- Create and retrieve support tickets
- Update ticket status
- Assign tickets to support agents
- Manage ticket priorities
- Delete tickets with confirmation
- Search and filter tickets
- Dynamic dashboard statistics
- Ticket status distribution chart
- Ticket priority breakdown chart
- Input validation and error handling
- MySQL database integration
- Environment-based database configuration


## Application Screenshots

### Support Dashboard

![Dashboard](screenshots/Screenshot%202026-12-11%20210108.png)

### Create New Ticket

![Create Ticket](screenshots/Screenshot%202026-12-11%20210612.png)

### Ticket Management

![Ticket Management](screenshots/Screenshot%202026-12-11%20210116.png)


## Technologies Used

### Backend

- Python
- Flask
- MySQL
- REST API
- MySQL Connector
- Python Dotenv

### Frontend

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API
- CSS Grid
- Flexbox
- Responsive Web Design

### Development Tools

- Git
- GitHub
- PowerShell
- Command Prompt
- Chrome Developer Tools

## System Architecture

```text
Frontend Dashboard
HTML, CSS, JavaScript
         |
      REST API
         |
   Python / Flask
         |
    MySQL Database
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | SupportDesk dashboard |
| GET | /api/health | Application health status |
| GET | /tickets | Retrieve all tickets |
| POST | /tickets | Create a ticket |
| PATCH | /tickets/{id}/status | Update ticket status |
| PATCH | /tickets/{id}/assign | Assign support agent |
| DELETE | /tickets/{id} | Delete a ticket |

## Project Structure

```text
customer-support-ticket-system/
|
|-- app.py
|-- database.py
|-- schema.sql
|-- requirements.txt
|-- .env.example
|-- .gitignore
|-- README.md
|
|-- templates/
|   |-- index.html
|
|-- static/
|   |-- style.css
|   |-- script.js
|
|-- screenshots/
    |-- dashboard.png
    |-- create-ticket.png
    |-- ticket-management.png
```

## Installation and Setup

### 1. Clone the repository

```cmd
git clone https://github.com/amoghks-5323/customer-support-ticket-system.git
cd customer-support-ticket-system
```

### 2. Configure Python environment

```cmd
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Configure MySQL

Install and configure MySQL Server.

Run schema.sql using a MySQL administrator account.

Create a dedicated database user:

```sql
CREATE USER 'ticket_user'@'localhost'
IDENTIFIED BY RANDOM PASSWORD;

GRANT SELECT, INSERT, UPDATE, DELETE
ON customer_support_db.*
TO 'ticket_user'@'localhost';
```

### 4. Configure environment variables

```cmd
copy .env.example .env
```

Update the .env file with your local MySQL database credentials.

### 5. Run the application

```cmd
python app.py
```

### 6. Open the dashboard

http://127.0.0.1:5000/

## Ticket Status Management

- Open
- In Progress
- Resolved
- Closed

## Ticket Priority Management

- High
- Medium
- Low

## Testing

The application was manually tested using browser-based requests, PowerShell and the frontend dashboard.

Testing includes:

- Ticket creation
- Ticket retrieval
- Status updates
- Agent assignment
- Ticket deletion
- Search and filtering
- Dynamic analytics
- Frontend and backend integration

## Security

- Parameterized SQL queries
- Dedicated database user configuration
- Environment variables for database credentials
- Git ignore rules for sensitive files
- Backend input validation
- Safe rendering of ticket data
- Ticket deletion confirmation

## Future Enhancements

- User authentication and authorization
- Role-based access control
- Email notifications
- Ticket history and audit logs
- Automated testing
- Docker containerization
- Jenkins CI/CD pipeline
- AWS cloud deployment

## Learning Outcomes

- Full-stack application development
- Python backend development
- REST API development
- SQL and database integration
- CRUD operations
- Responsive UI development
- JavaScript DOM manipulation
- Frontend and backend integration
- Application debugging
- Git and GitHub workflows

## Project Status

Completed core full-stack functionality for local development and demonstration.

Authentication and production deployment are future enhancements.

## Project Type

Personal Full-Stack Software Development Portfolio Project

## Author

**Amogh Venkatesh Prasad K S**

Computer Science Engineering Graduate

GitHub: https://github.com/amoghks-5323

LinkedIn: https://www.linkedin.com/in/amoghks5323
