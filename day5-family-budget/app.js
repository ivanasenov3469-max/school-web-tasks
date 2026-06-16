const expenseForm = document.getElementById("expenseForm");
const incomeForm = document.getElementById("incomeForm");
const expenseList = document.getElementById("expenseList");
const incomeList = document.getElementById("incomeList");
const incomeTotal = document.getElementById("incomeTotal");
const expenseTotal = document.getElementById("expenseTotal");
const balance = document.getElementById("balance");

const STORAGE_KEY = "familyBudgetData";
let expenses = [];
let incomes = [];

function loadBudget() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
        const parsedData = JSON.parse(savedData);
        expenses = parsedData.expenses || [];
        incomes = parsedData.incomes || [];
    }
}

function saveBudget() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ expenses, incomes }));
}

function formatMoney(value) {
    return `$${value.toFixed(2)}`;
}

function getTotal(items) {
    return items.reduce((total, item) => total + item.amount, 0);
}

function createEntryItem(item, type) {
    const li = document.createElement("li");
    li.className = "entry";

    const details = document.createElement("div");
    const title = document.createElement("span");
    title.className = "entry-title";
    title.textContent = `${item.description} - ${formatMoney(item.amount)}`;

    const meta = document.createElement("span");
    meta.className = "entry-meta";
    meta.textContent = type === "expense" ? item.category : "Income";

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteEntry(item.id, type));

    details.append(title, meta);
    li.append(details, deleteButton);
    return li;
}

function renderList(listElement, items, type) {
    listElement.innerHTML = "";

    if (items.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty-state";
        empty.textContent = type === "expense" ? "No expenses yet." : "No income yet.";
        listElement.appendChild(empty);
        return;
    }

    items.forEach((item) => listElement.appendChild(createEntryItem(item, type)));
}

function updateSummary() {
    const totalIncome = getTotal(incomes);
    const totalExpenses = getTotal(expenses);
    const currentBalance = totalIncome - totalExpenses;

    incomeTotal.textContent = formatMoney(totalIncome);
    expenseTotal.textContent = formatMoney(totalExpenses);
    balance.textContent = formatMoney(currentBalance);
    balance.classList.toggle("positive", currentBalance >= 0);
    balance.classList.toggle("negative", currentBalance < 0);
}

function renderBudget() {
    renderList(expenseList, expenses, "expense");
    renderList(incomeList, incomes, "income");
    updateSummary();
    saveBudget();
}

function addExpense(event) {
    event.preventDefault();

    const description = document.getElementById("expenseDescription").value.trim();
    const amount = Number(document.getElementById("expenseAmount").value);
    const category = document.getElementById("expenseCategory").value;

    if (!description || amount <= 0) {
        return;
    }

    expenses.push({ id: Date.now(), description, amount, category });
    expenseForm.reset();
    renderBudget();
}

function addIncome(event) {
    event.preventDefault();

    const description = document.getElementById("incomeDescription").value.trim();
    const amount = Number(document.getElementById("incomeAmount").value);

    if (!description || amount <= 0) {
        return;
    }

    incomes.push({ id: Date.now(), description, amount });
    incomeForm.reset();
    renderBudget();
}

function deleteEntry(id, type) {
    if (type === "expense") {
        expenses = expenses.filter((expense) => expense.id !== id);
    } else {
        incomes = incomes.filter((income) => income.id !== id);
    }

    renderBudget();
}

expenseForm.addEventListener("submit", addExpense);
incomeForm.addEventListener("submit", addIncome);

loadBudget();
renderBudget();
