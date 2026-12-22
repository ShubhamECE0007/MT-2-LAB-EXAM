# MT2-LABEXAM: Company Employee Directory

Made by Shubham Singh

## Run Part A
```
npm install
node expressApp.js
```
Open http://localhost:5000

## Endpoints
| Method | URL | Use |
|---|---|---|
| GET | / | Welcome page |
| GET | /contact | Contact details |
| GET | /employees | All employees |
| GET | /employees?department=IT | Filter by department |
| GET | /employees/:id | One employee |
| POST | /employees | Add employee |
| PUT | /employees/:id | Update employee |
| DELETE | /employees/:id | Delete employee |

## Run Part B
Start MongoDB, then run:
```
mongosh --file employees.mongodb.js
```
Or open the file in VS Code (MongoDB extension) and click Run.
