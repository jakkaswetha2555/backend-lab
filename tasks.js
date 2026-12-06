/*
 * Feature: StudySprint CLI - Task Management
 *
 * Description:
 * A simple command-line task management application built using JavaScript.
 * It allows students to add study tasks, view task status, and generate
 * progress reports directly from the terminal.
 *
 * Features:
 * 1. Add study tasks with subject, description and planned hours.
 * 2. Display all tasks with their completion status.
 * 3. Generate a progress report containing:
 *    - Total number of tasks
 *    - Completed and pending tasks
 *    - Total planned study hours
 *    - Completion percentage
 *    - Performance category
 *
 * Concepts Used:
 * JavaScript data types, let/const, objects, arrays of objects,
 * functions, command-line arguments, type casting, strict equality,
 * if/else/else if, for loops and for...of loops.
 *
 * Current Limitation:
 * Tasks are stored in memory and reset when the program exits.
 * Persistent storage will be implemented in a future version.
 *
 * Tech Stack: JavaScript, Node.js
 */

const tasks = [
    {
        id: 1,
        subject: "JavaScript",
        task: "Learn functions",
        hours: 2,
        completed: true
    },
    {
        id: 2,
        subject: "DSA",
        task: "Solve array problems",
        hours: 3,
        completed: true
    },
    {
        id: 3,
        subject: "JavaScript",
        task: "Learn Map and Filter",
        hours: 2,
        completed: false
    },
];
let display=function(tasks){
    let count=1
    for(let t of tasks)
        {
            console.log(count,t.task)
            count++
        }
}
console.log("-------StudySprint-Task Manager-------")
let c=process.argv[2];
function addTask(tid,sub,tsk,h)
    {
        tasks.push({id:tid,subject:sub,task:tsk,hours:h,completed:false})
    }
if(c=='add')
{
    let tid=tasks.length+1;
    let h=Number(process.argv[5])
    addTask(tid,process.argv[3],process.argv[4],h)
    console.log("Task Added");
    console.log(tasks)//improvise later with json
}
else if(c=='list')
{
    for(let t of tasks)
    {
        if(t.completed===true)
        {
            console.log("The task "+t.task+" is completed")
        }
        else
        {
            console.log("The task "+t.task+" is pending")
        }
    }
}
else if(c=='report')//edge case improvement
{
    console.log("Total No of Tasks :"+tasks.length)
    let c=0,sum=0;
    if(tasks.length!=0)//edge case to avoid NaN in completion percentage
    {
    for(let t of tasks)
    {
        if(t.completed===true)
        {
            c++;
        }
        sum=sum+t.hours;
    }
    console.log("Completed Tasks:"+c)
    console.log("Pending Tasks:"+(tasks.length-c))
    console.log("Total planned study hours:"+sum)//initially printed c instead of sum
    
    let p=(c/tasks.length*100);
    console.log("Completion percentage:"+p)
    console.log("Performance category:")
    if(p>=90 && p<=100)
    {
        console.log("Excellent")
    }
    else if(p>=75 && p<=89)
    {
        console.log("Very Good")
    }
    else if(p>=50 && p<=74)
    {
        console.log("Needs Improvement")
    }
    else
    {
        console.log("Critical")
    }
   }
}
else if(c=='search')
{
    let key=process.argv[3].toLowerCase()
    let a2=tasks.filter((t)=>t.subject.toLowerCase()==key || t.task.toLowerCase()==key)
    if(a2.length>0)
    console.log(a2)
    else
        console.log("No Results Found")
}
else if(c=='filter')
{
    let type=process.argv[3]
    if(type=='all')
    {
        display(tasks)
    }
    else if(type=='completed')
    {
        let a2=tasks.filter((taskObj)=>(taskObj.completed===true))
        display(a2)
    }
    else if(type=='pending')
    {
        let a2=tasks.filter((taskObj)=>(taskObj.completed===false))
        display(a2)
        
    }
}
