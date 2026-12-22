use("companyDB");
.
// Setup (old data is cleared so the file can be run again)
db.employees.deleteMany({});
db.employees.insertMany([
  { id: 1, name: "Anil Kumar", department: "HR", designation: "Manager", salary: 55000, leavesLeft: 12 },
  { id: 2, name: "Pooja Sharma", department: "IT", designation: "Developer", salary: 60000, leavesLeft: 8 },
  { id: 3, name: "Rahul Verma", department: "IT", designation: "Tester", salary: 45000, leavesLeft: 0 },
  { id: 4, name: "Sneha Nair", department: "Finance", designation: "Accountant", salary: 48000, leavesLeft: 5 },
  { id: 5, name: "Karan Malhotra", department: "HR", designation: "Executive", salary: 35000, leavesLeft: 10 },
  { id: 6, name: "Divya Reddy", department: "Finance", designation: "Analyst", salary: 52000, leavesLeft: 0 },
]);

// Q5: new joining
db.employees.insertOne({
  id: 7, name: "Meera Joshi", department: "IT", designation: "Developer", salary: 58000, leavesLeft: 15,
});
console.log("Q5:", db.employees.find({ department: "IT" }).toArray());

// Q6: salary between 45000 and 55000
console.log("Q6:", db.employees.find(
  { salary: { $gte: 45000, $lte: 55000 } },
  { _id: 0, name: 1, salary: 1 }
).toArray());

// Q7: HR and Finance with at least one leave, high salary first
console.log("Q7:", db.employees.find({
  department: { $in: ["HR", "Finance"] },
  leavesLeft: { $gte: 1 },
}).sort({ salary: -1 }).toArray());

// Q8: increment for IT, then add skill ($addToSet avoids duplicates)
db.employees.updateMany({ department: "IT" }, { $inc: { salary: 4000 } });
db.employees.updateOne({ id: 2 }, { $addToSet: { skills: "team-lead" } });
console.log("Q8:", db.employees.find({ department: "IT" }).toArray());

// Q9: end of month update
console.log("Q9:", db.employees.bulkWrite([
  {
    insertOne: {
      document: { id: 8, name: "Amit Singh", department: "IT", designation: "Support Engineer", salary: 40000, leavesLeft: 10 },
    },
  },
  { updateOne: { filter: { id: 1 }, update: { $inc: { leavesLeft: -2 } } } },
  { updateOne: { filter: { id: 25 }, update: { $set: { salary: 40000 } }, upsert: true } },
  { deleteMany: { filter: { leavesLeft: 0 } } },
]));
console.log("Final data:", db.employees.find().toArray());
