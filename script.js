let employee = [
  { id: 1, name: "jack", age: 25, profession: "developer" },
  { id: 2, name: "john", age: 28, profession: "admin" },
  { id: 3, name: "sam", age: 35, profession: "developer" },
  { id: 4, name: "mike", age: 22, profession: "admin" }
];

function showOutput(data) {
  document.getElementById("output-box").innerText = JSON.stringify(data, null, 2);
}



function PrintDeveloperbyMap() {
  let result = employee
    .map(emp => (emp.profession === "developer" ? emp : null))
    .filter(Boolean);

  showOutput(result);
}


function PrintDeveloperbyForEach() {
  let result = [];
  employee.forEach(emp => {
    if (emp.profession === "developer") {
      result.push(emp);
    }
  });
  showOutput(result);
}



function addData() {
  employee.push({ id: 5, name: "Rohan", age: 30, profession: "developer" });
  showOutput(employee);
}


function removeAdmin() {
  employee = employee.filter(emp => emp.profession !== "admin");
  showOutput(employee);
}


function ConcatinateArray() {
  let newEmployees = [
    { id: 6, name: "Neha", age: 27, profession: "developer" },
    { id: 7, name: "Priya", age: 29, profession: "admin" }
  ];

  let combined = employee.concat(newEmployees);
  showOutput(combined);
}
