import express from "express";

const app = express();
const PORT = 5000;

// print method and url of every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.json());

let employees = [
  { id: 1, name: "Anil Kumar", department: "HR", designation: "Manager", salary: 55000, leavesLeft: 12 },
  { id: 2, name: "Pooja Sharma", department: "IT", designation: "Developer", salary: 60000, leavesLeft: 8 },
  { id: 3, name: "Rahul Verma", department: "IT", designation: "Tester", salary: 45000, leavesLeft: 0 },
];

// Q1: HTML pages
app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to TechNova Solutions</h1><p>Employee Directory Application</p>");
});

app.get("/contact", (req, res) => {
  res.status(200).send(`
    <h1>TechNova Solutions</h1>
    <p>Address: Sector 62, Noida, Uttar Pradesh</p>
    <p>Working Hours: Monday to Friday, 9:00 AM to 6:00 PM</p>
  `);
});

// Q2: get all employees, or filter by department
app.get("/employees", (req, res) => {
  const { department } = req.query;

  if (department) {
    const result = employees.filter(
      (emp) => emp.department.toLowerCase() === String(department).toLowerCase()
    );
    return res.status(200).json(result);
  }

  res.status(200).json(employees);
});

app.get("/employees/:id", (req, res) => {
  const employee = employees.find((emp) => emp.id === Number(req.params.id));

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  res.status(200).json(employee);
});

// Q3: add employee
app.post("/employees", (req, res) => {
  const { id, name, department, designation, salary, leavesLeft } = req.body || {};
  const fields = [id, name, department, designation, salary, leavesLeft];

  // leavesLeft can be 0, so we can't just check with !value
  if (fields.some((value) => value === undefined || value === null || value === "")) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (typeof salary !== "number" || salary <= 0) {
    return res.status(400).json({ message: "Salary must be a positive number" });
  }

  if (employees.some((emp) => emp.id === Number(id))) {
    return res.status(409).json({ message: "Employee id already exists" });
  }

  const employee = { id: Number(id), name, department, designation, salary, leavesLeft };
  employees.push(employee);
  res.status(201).json({ message: "Employee added successfully", employee });
});

// update employee (id stays the same)
app.put("/employees/:id", (req, res) => {
  const employee = employees.find((emp) => emp.id === Number(req.params.id));

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const updates = req.body || {};

  if (updates.salary !== undefined && (typeof updates.salary !== "number" || updates.salary <= 0)) {
    return res.status(400).json({ message: "Salary must be a positive number" });
  }

  Object.assign(employee, updates, { id: employee.id });
  res.status(200).json({ message: "Employee updated successfully", employee });
});

app.delete("/employees/:id", (req, res) => {
  const index = employees.findIndex((emp) => emp.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const [employee] = employees.splice(index, 1);
  res.status(200).json({ message: "Employee deleted successfully", employee });
});

// Q4: unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// error handling middleware
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err.message);
  res.status(500).json({ message: "Something went wrong on the server" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
