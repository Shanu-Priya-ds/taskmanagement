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
let tableElement = document.getElementById("tableBody");
let searchStatusElement = document.getElementById("searchStatus");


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
});

searchStatusElement.addEventListener('change',()=>{
    //clear the existing table date 
    tableElement.innerHTML="";
    //filter the table data based on the dropddown value 
    //For All, populate the entire list
    if(searchStatusElement.value=="All"){
        CreateAllTableData();
    }else if(searchStatusElement.value=="In Progress"){//show only the inprogress tasks
         createFilteredTable(taskList.filter(taskItem => 
            taskItem.status=="In Progress" ? true: false));
    }else if(searchStatusElement.value=="Completed"){//show only the completed tasks
         createFilteredTable(taskList.filter(taskItem => 
            taskItem.status=="Completed" ? true: false));
    }else if(searchStatusElement.value=="OverDue"){//show only the overdue tasks
         createFilteredTable(taskList.filter(taskItem => 
            taskItem.status=="OverDue" ? true: false));
    }
      
});

//Add Task to the taskList array
function addTask() {
    let task={};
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
    console.log(taskList)
    taskList.forEach(taskItem => {
        createTableRow(taskItem);

    });

}

function createFilteredTable(list){
    list.forEach(list=>{
        createTableRow(list);
    })
}
function createTableRow(taskItem) {
    let trElement = document.createElement("tr");

    createTableData(trElement, taskItem.taskName, false);
    createTableData(trElement, taskItem.category, false);
    createTableData(trElement, taskItem.status, true);
    createTableData(trElement, taskItem.deadline, false);

    console.log(trElement);
    //append tr element
    tableElement.appendChild(trElement);
}

function createTableData(trElement, taskItem, isContentEditable) {
    //create td element
    let tdElement = document.createElement("td");
    if(isContentEditable){
        tdElement.setAttribute("contenteditable", true);
    }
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

//add event listener to the td
tableElement.addEventListener("click", (e)=>{
    //console.log(e.target);
    
    //1.skip this event listener for other table data.
    if(e.target.cellIndex!=2) return;
    
    console.log("inside table body event listener");
    console.log(e);
    console.log(e.target.firstChild.data);
    
    //2.change the status data to empty , to update it to dropdown
    e.target.innerHTML="";
    
   //change the status to dropdown
  
   //3. Create dropdown element with the status.
    let optionValues = ["In Progress", "Completed", "OverDue"]; 
    let selectElement = document.createElement("select");
    optionValues.forEach((value) => {
        let optionElement = document.createElement("option");
        optionElement.value = value;
        optionElement.textContent = value;
        selectElement.appendChild(optionElement);
    });
    //4. append the dropdwon to selected td
    e.target.appendChild(selectElement);

    //5.Add event listener for dropdown change
    selectElement.addEventListener('change',()=>{
        //update in UI
         e.target.innerHTML=selectElement.value;
         let taskName = e.target.parentElement.firstChild.innerHTML;
         //update the arrayList, so that filter and refresh table works.
         let taskObj = taskList.find(taskItem => taskItem.taskName===taskName);
         taskObj.status = selectElement.value;
    })
     
   
})

