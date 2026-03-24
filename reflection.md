## Challenges faced during the project.
- I haven't implemented the localstorage of the tasks, submitting the html form refreshed the page, so couldn't test the other functionalities
- Updating the task status in table data was bit challenging. 

## How you approached solving those challenges.
 - So, commented the form for now, instead, added an event listener to the button and added the task. Later, when I implement localstorage, will revert the form submit functionality.
 - Initially, 
    - I figured out that there is an attribute `contenteditable` which can be set for the table data.
    - I just set this flag to tru for status field.
    - Then learnt more about the events and DOM manipulation on it, then proceeded with the below.
    - Set the event listener for the tbody than the td, so that the event can be delegated to all the table rows.
    - Added a condition that only for the second column,
        - replace the text with dropdown,
        - on change of the dropdown, change back the `td` with textdata and
        - update the taskList with the status for the chosen task.  
        
## What you would improve if given more time.
 - would populate the form field in a dialog than simply showing on the main page.
 - Would add more styles to the UI 
 - Would add more filtering options like category, taskname, duedate. currently have added filter only for status.