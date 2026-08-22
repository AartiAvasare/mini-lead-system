# Student Enrollment Form using JsonPowerDB

## Description

The Student Enrollment Form is a web-based application developed using HTML, CSS, JavaScript, jQuery, and JsonPowerDB (JPDB). The application allows users to store, retrieve, and update student records in the `STUDENT-TABLE` relation of the `SCHOOL-DB` database.

The form uses `Roll-No` as the primary key. When a user enters a Roll Number, the system checks whether the record already exists in the database. If the record does not exist, the user can enter student details and save them. If the record exists, the data is automatically fetched and displayed for updating.

---

## Features

- Add new student records
- Retrieve existing student records
- Update existing student records
- Reset form functionality
- Primary key validation
- Empty field validation
- Automatic form control enabling/disabling
- JsonPowerDB integration

---

## Database Details

**Database Name:** SCHOOL-DB

**Relation/Table Name:** STUDENT-TABLE

**Primary Key:** Roll-No

### Input Fields

- Roll-No
- Full-Name
- Class
- Birth-Date
- Address
- Enrollment-Date

---

## Benefits of Using JsonPowerDB

1. High Performance NoSQL Database
2. Simple and easy-to-use REST API
3. Fast query execution
4. Schema-free database design
5. Lightweight and developer-friendly
6. Easy integration with web applications
7. Real-time data processing
8. Reduced development time
9. Supports CRUD operations efficiently
10. Secure and scalable database solution

---

## Scope of Functionalities

### Save Record

- Checks whether Roll-No exists.
- Saves new student data into JsonPowerDB.

### Update Record

- Retrieves existing student data.
- Updates modified information.

### Reset Form

- Clears all fields.
- Returns the form to its initial state.

### Validation

- Prevents saving or updating empty fields.
- Ensures data integrity.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- jQuery
- JsonPowerDB (JPDB)

---

## Project Workflow

1. User enters Roll-No.
2. System checks database for existing record.
3. If record does not exist:
   - Enable Save button.
   - Allow user to enter details.

4. If record exists:
   - Display student information.
   - Enable Update button.

5. Save or Update data in JsonPowerDB.
6. Reset form after successful operation.

---

## Release History

### Version 1.0

- Created Student Enrollment Form UI.
- Connected application with JsonPowerDB.
- Implemented Save functionality.
- Implemented Update functionality.
- Added Reset functionality.
- Added Primary Key validation.
- Added Empty Field validation.
- Uploaded project to GitHub.

GitHub Repository:
(Add your GitHub repository link here)

---

## Project Status

Completed and ready for submission.

---

## Example Use

### New Student Entry

Roll-No: 101

Full Name: Aarti Avasare

Class: 10

Birth Date: 2005-05-10

Address: Pune

Enrollment Date: 2026-08-22

### Existing Student Update

Enter Roll-No → Existing record loads automatically → Modify details → Click Update.

---

## Sources

- JsonPowerDB Documentation
- Login2Xplore Learning Resources
- HTML, CSS, JavaScript Documentation

---

## Author

Aarti Avasare

B.Tech Graduate (2025)

Student Enrollment Form Project using JsonPowerDB
