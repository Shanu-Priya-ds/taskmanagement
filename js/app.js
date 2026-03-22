//Task Object
let task = {
    taskName:"",
    category:"",
    deadline:"",
    status:""
};

//cache form elements
let taskNameElement = document.getElementById("taskName");
let categoryElement = document.getElementById("category");
let deadlineElement = document.getElementById("deadline");
let statuselement = document.getElementById("status");
let addTaskBtnElement = document.getElementById("addTaskBtn");

//taskList Array
let taskList=[];

//Add Event Listeners
addTaskBtnElement.addEventListener('click', () =>{
    addTask();
})

//Add Task to the taskList array
function addTask(){
    task.taskName = taskNameElement.value;
    task.category = categoryElement.value;
    task.deadline =deadlineElement.value;
    task.status =statuselement.value;
    taskList.push(task);
    console.log(taskList);
    alert(`Task '${task.taskName}' Added successfully...`);
}
