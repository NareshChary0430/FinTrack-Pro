// ==========================================
// Dashboard JavaScript
// ==========================================

console.log("Dashboard Loaded Successfully");


// ==========================================
// DOM Elements
// ==========================================

const userName = document.getElementById("userName");

const logoutBtn = document.getElementById("logoutBtn");

const openModal = document.getElementById("openModal");

const closeModal = document.getElementById("closeModal");

const cancelBtn = document.getElementById("cancelBtn");

const transactionModal = document.getElementById("transactionModal");


// ==========================================
// Check Login Session
// ==========================================

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if(currentUser === null){

    alert("Please login first.");

    window.location.href = "index.html";

}


// ==========================================
// Show Logged In User
// ==========================================

userName.textContent = currentUser.name;


// ==========================================
// Logout
// ==========================================

logoutBtn.addEventListener("click",function(){

    localStorage.removeItem("currentUser");

    window.location.href = "index.html";

});


// ==========================================
// Open Modal
// ==========================================

openModal.addEventListener("click", function () {

    transactionForm.reset();

    transactionMessage.textContent = "";

    dateInput.value = new Date().toISOString().split("T")[0];

    transactionModal.style.display = "flex";

});


// ==========================================
// Close Modal
// ==========================================

closeModal.addEventListener("click",function(){

    transactionModal.style.display = "none";

});


// ==========================================
// Cancel Button
// ==========================================

cancelBtn.addEventListener("click",function(){

    transactionModal.style.display = "none";

});


// ==========================================
// Close Modal By Clicking Outside
// ==========================================

window.addEventListener("click",function(event){

    if(event.target === transactionModal){

        transactionModal.style.display = "none";

    }

});

// ==========================================
// Transaction DOM Elements
// ==========================================

const transactionForm = document.getElementById("transactionForm");

const typeInput = document.getElementById("type");

const descriptionInput = document.getElementById("description");

const amountInput = document.getElementById("amount");

const dateInput = document.getElementById("date");
dateInput.value = new Date().toISOString().split("T")[0];

const categoryInput = document.getElementById("category");

const transactionMessage = document.getElementById("transactionMessage");



// ==========================================
// Load Transactions
// ==========================================

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];



// ==========================================
// Add Transaction
// ==========================================

transactionForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const type = typeInput.value;

    const description = descriptionInput.value.trim();

    const amount = Math.abs(Number(amountInput.value));

    const date = dateInput.value;

    const category = categoryInput.value;

    if (
        type === "" ||
        description === "" ||
        amount <= 0 ||
        date === "" ||
        category === ""
    ) {

        showTransactionMessage(
            "Please fill all fields.",
            "red"
        );

        return;

    }

    const transaction = {

        id: Date.now(),

        userId: currentUser.id,

        type: type,

        description: description,

        amount: amount,

        date: date,

        category: category

    };

    transactions.push(transaction);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    showTransactionMessage(
        "Transaction Added Successfully",
        "green"
    );

    renderTransactions();

    transactionForm.reset();


transactionMessage.textContent = "";

transactionModal.style.display = "none";

});


function showTransactionMessage(message, color){

    transactionMessage.textContent = message;

    transactionMessage.style.color = color;

    transactionMessage.style.fontWeight = "600";

    transactionMessage.style.marginBottom = "15px";

}


const balanceCard = document.getElementById("balance");

const incomeCard = document.getElementById("income");

const expenseCard = document.getElementById("expense");

const totalTransactionsCard = document.getElementById("totalTransactions");

const transactionTable = document.getElementById("transactionTable");


// ==========================================
// Render Transactions
// ==========================================

function renderTransactions() {

    transactionTable.innerHTML = "";

    let userTransactions = transactions.filter(function(transaction){

        return transaction.userId === currentUser.id;

    });


    // Apply Filter

    if(activeFilter === "Income"){

        userTransactions = userTransactions.filter(function(transaction){

            return transaction.type === "Income";

        });

    }

    if(activeFilter === "Expense"){

        userTransactions = userTransactions.filter(function(transaction){

            return transaction.type === "Expense";

        });

    }


    userTransactions.forEach(function(transaction){

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${transaction.date}</td>

            <td>${transaction.description}</td>

            <td>${transaction.category}</td>

            <td>${transaction.type}</td>

            <td class="${transaction.type === "Income" ? "income" : "expense"}">

                ${transaction.type === "Income" ? "+" : "-"} ₹${transaction.amount}

            </td>

            <td>

                <button
                    class="delete-btn"
                    onclick="deleteTransaction(${transaction.id})">

                    Delete

                </button>

            </td>

        `;

        transactionTable.appendChild(row);

    });

    updateSummaryCards();

renderChart();

}

// ==========================================
// Update Summary Cards
// ==========================================

function updateSummaryCards(){

    const userTransactions = transactions.filter(function(transaction){

        return transaction.userId === currentUser.id;

    });

    let income = 0;

    let expense = 0;

    userTransactions.forEach(function(transaction){

        if(transaction.type === "Income"){

            income += transaction.amount;

        }else{

            expense += transaction.amount;

        }

    });

    const balance = income - expense;

    balanceCard.textContent = `₹${balance}`;

    incomeCard.textContent = `₹${income}`;

    expenseCard.textContent = `₹${expense}`;

    totalTransactionsCard.textContent = userTransactions.length;

}


function deleteTransaction(id){

    transactions = transactions.filter(function(transaction){

        return transaction.id !== id;

    });

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    renderTransactions();

}


const allBtn = document.getElementById("allBtn");

const incomeBtn = document.getElementById("incomeBtn");

const expenseBtn = document.getElementById("expenseBtn");



let activeFilter = "All";



// ==========================================
// Filter Buttons
// ==========================================




// ==========================================
// Filter Buttons
// ==========================================

allBtn.addEventListener("click",function(){
    
    activeFilter = "All";
    
    setActiveButton(allBtn);
    
    renderTransactions();
    
});


incomeBtn.addEventListener("click",function(){
    
    activeFilter = "Income";
    
    setActiveButton(incomeBtn);
    
    renderTransactions();
    
});


expenseBtn.addEventListener("click",function(){
    
    activeFilter = "Expense";
    
    setActiveButton(expenseBtn);
    
    renderTransactions();
    
});


function setActiveButton(button){
    
    allBtn.classList.remove("active");
    
    incomeBtn.classList.remove("active");
    
    expenseBtn.classList.remove("active");
    
    button.classList.add("active");
    
}



// ==========================================
// Chart
// ==========================================

const chartCanvas = document.getElementById("cashFlowChart");

let cashFlowChart;


// ==========================================
// Render Chart
// ==========================================

function renderChart(){

    const userTransactions = transactions.filter(function(transaction){

        return transaction.userId === currentUser.id;

    });

    let income = 0;

    let expense = 0;

    userTransactions.forEach(function(transaction){

        if(transaction.type === "Income"){

            income += transaction.amount;

        }else{

            expense += transaction.amount;

        }

    });

    // Destroy previous chart

    if(cashFlowChart){

        cashFlowChart.destroy();

    }

    cashFlowChart = new Chart(chartCanvas,{

        type:"bar",

        data:{

            labels:["Income","Expense"],

            datasets:[{

                label:"Amount",

                data:[income,expense],

                backgroundColor:[

                    "#22c55e",

                    "#ef4444"

                ],

                borderRadius:8

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{
                    display:false
                }

            },

            scales:{

                y:{
                    beginAtZero:true
                }

            }

        }

    });

}



// settings page 



renderTransactions();