
const users = [
    { uid: 101, name: "Swetha", monthlyBudget: 10000 },
    { uid: 102, name: "Kalyan", monthlyBudget: 8000 },
    { uid: 103, name: "Anju", monthlyBudget: 6000 },
    { uid: 104, name: "Abhi", monthlyBudget: 7500 }
];

const expenses = [
    {
        eid: 1,
        uid: 101,
        title: "College Lunch",
        amount: 120,
        category: "Food",
        paymentMode: "UPI",
        date: "2026-12-07",
        description: "Lunch with friends"
    },
    {
        eid: 2,
        uid: 101,
        title: "Bus Pass",
        amount: 500,
        category: "Transport",
        paymentMode: "Cash",
        date: "2026-12-05",
        description: "College travel"
    },
    {
        eid: 3,
        uid: 102,
        title: "Movie Ticket",
        amount: 250,
        category: "Entertainment",
        paymentMode: "UPI",
        date: "2026-12-06",
        description: "Weekend movie"
    }
];

const categories = [
    "Food", "Transport", "Education", "Shopping",
    "Entertainment", "Health", "Bills", "Other"
];

const paymentModes = [
    "Cash", "UPI", "Card", "Net Banking"
];

let display=function(expe){
    let c=1;
    for(let e of expe)
    {
        console.log("Record",c,":\n",e)
        c++
    }
}
// Read command-line arguments
let ch = process.argv[2];

if (ch === "add") {

let uid = Number(process.argv[3]);
let title = process.argv[4];
let amount = Number(process.argv[5]);
let category = process.argv[6];
let paymentMode = process.argv[7];
let date = process.argv[8];
let description = process.argv[9];

let eid=expenses.length+1
if (!users.find(u => u.uid === uid)) {
    console.log("Invalid user ID");
}
else if (!title || title.trim() === "") {
    console.log("Title cannot be empty");
}
else if (amount<=0||!Number.isFinite(amount)) {
    console.log("Invalid amount");
}
else if (!categories.includes(category)) {
    console.log("Invalid category");
}
else if (!paymentModes.includes(paymentMode)) {
    console.log("Invalid payment mode");
}
else if(!description|| description.trim() === "")
{
    console.log("Description cannot be empty");
}
else
{
expenses.push({eid,uid,title,amount,category,paymentMode,date,description})
display(expenses)
}

}
else if (ch === "list") { 
    display(expenses)
}
else if (ch === "user") {

    let uno=Number(process.argv[3])
    let e2=expenses.filter((expObj)=>expObj.uid===uno)
    display(e2)

}
else if (ch === "update") {

    

}
else if (ch === "delete") {

    // Delete expense

}
else if (ch === "search") {

    let key = process.argv[3].toLowerCase();

    let result = expenses.filter(
    e => e.title.toLowerCase().includes(key) || e.description.toLowerCase().includes(key)
    );

    display(result);
}
else if (ch === "filter") {
    let ch2=process.argv[3]
    if(ch2==="category")
    {
        let cat=process.argv[4]
        if(categories.includes(cat))
        {
        let e2=expenses.filter((expObj)=>expObj.category===cat)
        if(e2.length>0)
        {
        display(e2)
        }
        else
        {
            console.log("No Fesults Found")
        }
        }
        else
        {
            console.log("Incompatible Category!")
        }
    }
    else if(ch2==="paymentMode")
    {
        let typeOfPayment=process.argv[5]
        if(paymentModes.includes(typeOfPayment))
        {
        let e2=expenses.filter((expObj)=>expObj.paymentMode===typeOfPayment)
        if(e2.length>0)
        {
        display(e2)
        }
        else
        {
            console.log("No Fesults Found")
        }
        }
        else
        {
            console.log("Incompatible Payment Mode!")
        }
    }
    else if(ch2==="date")
    {
        let newDate=process.argv[5]
        let e2=expenses.filter((expObj)=>expObj.date===newDate)
        if(e2.length>0)
        {
        display(e2)
        }
        else
        {
            console.log("No Fesults Found")
        }
    }
    else if(ch2==="range")
    {
        let min=Number(process.argv[5])
        let max=Number(process.argv[6])
        let e2=expenses.filter((expObj)=>expObj.amount>=min && expObj.amount<=max)
        if(e2.length>0)
        {
        display(e2)
        }
        else
        {
            console.log("No Fesults Found")
        }

    }
}
else if (ch === "sort") {

    //let ch2=process.argv[4]
    /*if(ch2==="amount")
    {
        
    }*/

}
else if (ch === "report") {
    let uno=Number(process.argv[3])
    let e2=expenses.filter((expObj)=>expObj.uid===uno)
    let totalExp=e2.reduce((total,expObj)=>total+expObj.amount,0)
    console.log("Total Expenses:"+totalExp)
    console.log("Average Expense:"+totalExp/e2.length*100)
    let highExp=e2.reduce((total,expObj)=>total>expObj.amount?total:expObj.amount,0)
    console.log("Highest Expense:"+highExp)
    let lowExp=e2.reduce((total,expObj)=>total<expObj.amount?total:expObj.amount,100000)
    console.log("Lowest Expense:"+lowExp)

}
else if (ch === "budget") {

    // Display budget information

}
else if (ch === "dashboard") {

    // soon

}
else {

    console.log("Invalid command!");
    console.log("Available commands: add, list, user, update, delete, search, filter, sort, report, budget, dashboard");

}
