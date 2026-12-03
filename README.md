# Employee Management System

A full-stack **Employee Management System** developed using **Java 17 and Spring Boot 3** to simplify employee record management. The application provides RESTful APIs, a responsive Bootstrap 5 frontend, and an H2 database for efficient data storage and management.

The system allows users to add, view, update, delete, and search employee records through a modern and user-friendly interface.

## Live Demo

**Deployed Application:**  https://employee-management-system-sjf1.onrender.com

**GitHub Repository:**  https://github.com/Khushisk14/Employee-management-system

-----

## Key Features

- **Add Employees:** Register new employees with their details.
- **View Employees:** Display all employee records in a structured table.
- **Update Employees:** Modify existing employee information.
- **Delete Employees:** Remove employee records with confirmation.
- **Search by ID:** Retrieve employee details using employee number.
- **Search by Name:** Find employees whose names start with a specific letter.
- **Experience Filter:** Filter employees based on minimum years of service.
- **Salary Filter:** Find employees earning above a specified salary.
- **Live Statistics:** Display total employees, average salary, and highest salary.
- **Notifications:** Display success and error messages using toast notifications.
- **Validation:** Client-side and server-side input validation.
- **Responsive UI:** Mobile-friendly interface using Bootstrap 5.

## Technologies Used

| Technology | Purpose |
|---|---|
| Java 17 | Backend programming |
| Spring Boot 3 | Application development |
| Spring MVC | REST API development |
| Spring Data JPA | Database operations |
| Jakarta Bean Validation | Input validation |
| H2 Database | Relational database |
| HTML5 | Web page structure |
| CSS3 | Styling and animations |
| JavaScript | Frontend functionality |
| Fetch API | Communication with REST APIs |
| Bootstrap 5 | Responsive user interface |
| Maven | Project and dependency management |
| Docker | Containerization and deployment |

## Employee Information

The system manages the following employee details:

| Field | Description |
|---|---|
| Employee Number | Automatically generated unique ID |
| Employee Name | Name of the employee |
| Date of Joining | Employee's joining date |
| Gender | Employee's gender |
| Basic Salary | Employee's basic salary |

## Validation Rules

The application implements the following validation rules:

- **Employee Name:** Required, minimum 2 characters, and must contain only letters.
- **Date of Joining:** Required and cannot be a future date.
- **Gender:** Required field.
- **Basic Salary:** Must be a positive numeric value with a maximum of 8 digits and 2 decimal places.

Both frontend and backend validation are implemented to maintain data accuracy.

## Database Configuration

The project uses the **H2 relational database**, so no separate database installation is required.

- The database is initialized automatically when the application starts.
- Spring Data JPA automatically creates and updates the `Employee` table.
- Database configuration is maintained in `application.properties`.
- Environment variables can override the default database settings.

### Database Table: Employee

| Column | Data Type | Constraint |
|---|---|---|
| Empno | INT | Primary Key, Auto Increment |
| EmpName | VARCHAR(100) | NOT NULL |
| DoJ | DATE | NOT NULL |
| Gender | VARCHAR(10) | NOT NULL |
| Bsalary | DECIMAL(10,2) | NOT NULL |

### Environment Variables

| Variable | Purpose | Default Value |
|---|---|---|
| SPRING_DATASOURCE_URL | Database URL | jdbc:h2:file:./data/empdb |
| SPRING_DATASOURCE_USERNAME | Database username | sa |
| SPRING_DATASOURCE_PASSWORD | Database password | Empty |
| SPRING_H2_CONSOLE_ENABLED | Enable H2 console | true |
| SERVER_PORT | Application port | 8080 |

## REST API Documentation

The application provides RESTful APIs for employee management.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/employees` | Retrieve all employees |
| GET | `/api/v1/employees/{empNo}` | Retrieve employee by ID |
| POST | `/api/v1/employees` | Add a new employee |
| PUT | `/api/v1/employees/{empNo}` | Update employee details |
| DELETE | `/api/v1/employees/{empNo}` | Delete an employee |
| GET | `/api/v1/employees/reports/prefix?letter=A` | Search employees by name prefix |
| GET | `/api/v1/employees/reports/experience?years=5` | Filter by minimum years of service |
| GET | `/api/v1/employees/reports/salary?minSalary=40000` | Filter by minimum salary |

## Project Structure

```text
Employee-management-system/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/college/employee/
│       │       ├── controller/
│       │       │   └── EmployeeController.java
│       │       │
│       │       ├── service/
│       │       │   ├── EmployeeService.java
│       │       │   └── EmployeeServiceImpl.java
│       │       │
│       │       ├── repository/
│       │       │   └── EmployeeRepository.java
│       │       │
│       │       ├── entity/
│       │       │   └── Employee.java
│       │       │
│       │       ├── dto/
│       │       │   └── EmployeeDTO.java
│       │       │
│       │       └── exception/
│       │           ├── ResourceNotFoundException.java
│       │           └── GlobalExceptionHandler.java
│       │
│       └── resources/
│           ├── application.properties
│           └── static/
│               ├── index.html
│               ├── css/
│               │   └── style.css
│               └── js/
│                   └── app.js
│
├── screenshots/
├── pom.xml
├── Dockerfile
├── .gitignore
└── README.md
```

## How to Run the Project Locally

### Prerequisites

Make sure the following tools are installed:

- Java JDK 17
- Git
- Eclipse IDE or any Java IDE
- Maven (or use the included Maven Wrapper)

### Step 1: Clone the Repository

```bash
git clone https://github.com/Khushisk14/Employee-management-system.git
```

### Step 2: Open the Project

Open Eclipse IDE and select:

`File → Import → Existing Maven Projects`

Choose the cloned project folder and click Finish.

### Step 3: Run the Application

**Using Eclipse:**

Right-click the main Spring Boot application class and select:

`Run As → Spring Boot App`

**Using Windows Terminal:**

```bash
mvnw.cmd spring-boot:run
```

**Using Linux/macOS:**

```bash
./mvnw spring-boot:run
```

### Step 4: Open the Application

Open your browser and visit:

http://localhost:8080

### Step 5: Access H2 Database Console (Optional)

http://localhost:8080/h2-console

Use the following connection details:

- JDBC URL: `jdbc:h2:file:./data/empdb`
- Username: `sa`
- Password: Leave empty (default configuration).

## Screenshots

### 1. Home Page

![image Alt](https://github.com/Khushisk14/Employee-management-system/blob/290a79d9688258f42f9a70c28f00c02190fa3bf7/Screenshot%202026-12-03%20220858.png)

### 2. Add Employee

![image Alt](https://github.com/Khushisk14/Employee-management-system/blob/14183ed870d064ef4ec8857df85cf2fd8f6944af/Screenshot%20(141).png)

### 3. Update Employee

![image Alt](https://github.com/Khushisk14/Employee-management-system/blob/9e436b74e0c38d3f385c6a703c8294bfa0a54ab9/Screenshot%202026-12-03%20215656.png)

### 4. Success Notification

![image Alt](https://github.com/Khushisk14/Employee-management-system/blob/9e436b74e0c38d3f385c6a703c8294bfa0a54ab9/Screenshot%20(142).png)

### 5. Delete Confirmation

![image Alt](https://github.com/Khushisk14/Employee-management-system/blob/9e436b74e0c38d3f385c6a703c8294bfa0a54ab9/Screenshot%202026-12-03%20215736.png)
![image Alt](https://github.com/Khushisk14/Employee-management-system/blob/9e436b74e0c38d3f385c6a703c8294bfa0a54ab9/Screenshot%20(143).png)

### 6. Employee Records

![image Alt](https://github.com/Khushisk14/Employee-management-system/blob/b2030a56e96edcd87a33569186d6de01d4499e03/Screenshot%202026-11-29%20222451.png)

### 7. Employee Search by Name Prefix

![image Alt](https://github.com/Khushisk14/Employee-management-system/blob/a6df8d6640f1be846b7dca6089a621cb22beffe6/Screenshot%202026-11-29%20222618.png)
![image Alt](https://github.com/Khushisk14/Employee-management-system/blob/c94f79a076f1640c0cd765fb6d168e38b47ed9f8/Screenshot%20(138)%20-%20Copy.png)

## Future Enhancements

- User authentication and role-based access.
- Export employee reports to PDF and Excel.
- Pagination and advanced search.
- Department-wise employee management.
- Improved dashboard and analytics.

## Author

**Khushi Sunil Kudasomannavar**

B.E. Computer Science and Engineering  
Alva's Institute of Engineering and Technology, Moodbidri

- GitHub: [@Khushisk14](https://github.com/Khushisk14)
- LinkedIn: [Khushi Kudasomannavar](https://linkedin.com/in/khushi-kudasomannavar-a53a2b35a)

**USN:** 4AL24CS106

-----

⭐ If you find this project useful, consider giving the repository a star!





