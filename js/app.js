//Task Object
let task = {
    taskName: "",
    category: "",
    deadline: "",
    status: ""
};

//cache form elements
let taskNameElement = document.getElementById("taskName");
let categoryElement = document.getElementById("category");
let deadlineElement = document.getElementById("deadline");
let statuselement = document.getElementById("status");
let addTaskBtnElement = document.getElementById("addTaskBtn");
let tableElement = document.getElementById("taskTable");


let taskList = [];

//For testing, taskList Array
/**let taskList = [{
    taskName: "task1",
    category: "SBA",
    deadline: "120232",
    status: "In Progress"
}, {
    taskName: "task2",
    category: "SBA",
    deadline: "120232",
    status: "In Progress"
}, {
    taskName: "task3",
    category: "SBA",
    deadline: "120232",
    status: "In Progress"
}, {
    taskName: "task4",
    category: "SBA",
    deadline: "120232",
    status: "In Progress"
}];**/

//Add Event Listeners
addTaskBtnElement.addEventListener('click', () => {
    addTask();
})

//Add Task to the taskList array
function addTask() {
    task.taskName = taskNameElement.value;
    task.category = categoryElement.value;
    task.deadline = deadlineElement.value;
    task.status = statuselement.value;
    taskList.push(task);
    console.log(taskList);
    alert(`Task '${task.taskName}' Added successfully...`);
    //h the table
    createTableRow(task);
}

function CreateAllTableData() {
    //iterate taskList and create row for each item in array

    taskList.forEach(taskItem => {
        createTableRow(taskItem);

    });

}
function createTableRow(taskItem) {
    let trElement = document.createElement("tr");

    createTableData(trElement, taskItem.taskName);
    createTableData(trElement, taskItem.category);
    createTableData(trElement, taskItem.status);
    createTableData(trElement, taskItem.deadline);

    console.log(trElement);
    //append tr element
    tableElement.appendChild(trElement);
}

function createTableData(trElement, taskItem) {
    //create td element
    let tdElement = document.createElement("td");
    tdElement.innerText = taskItem;
    //append td element to tr element
    trElement.appendChild(tdElement);
}
/**
    * update the staus as Overdue if deadline past the current Date/time
 */

function updateStatus(){
    //iterate the taskList
    taskList.forEach(taskItem => {
        if(new Date(taskItem.deadline) > new Date()){
            taskItem.status = "Overdue";
        }
    });
}