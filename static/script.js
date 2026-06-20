console.log('script succesfuly')

const form = document.getElementById('expense-form')
const title = document.getElementById('title')
const amount = document.getElementById('amount')
const category = document.getElementById('category')
const date = document.getElementById('date')
const description = document.getElementById('description')
const tablebody = document.getElementById('expense-table-body')

form.addEventListener('submit', function(event){
    event.preventDefault();
    if (title.value == ''){
        console.log('Title is empty')
        return;
    }
    if (Number(amount.value) <= 0){
        console.log("Amount must be positive")
        return;
    }else if(amount.value == ''){
        console.log('Amount must be set')
        return;
    }
    if (date == ''){
        console.log('date is not set')
        return;
    }
    const expense = {
        title: title.value,
        amount: Number(amount.value),
        category: category.value,
        date: date.value,
        description: description.value
    }
    const row = document.createElement("tr");
    console.log(row);
    row.innerHTML = `
        <td>${expense.title}</td>
        <td>${expense.amount}</td>
        <td>${expense.category}</td>
        <td>${expense.date}</td>
        <td>${expense.description}</td>
        <td>
            <button>Edit</button>
            <button>Delete</button>
        </td>
    `;
    tablebody.appendChild(row)
    form.reset();
});

