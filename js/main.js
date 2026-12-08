console.log("SAVINGS JAVASCRIPT IS RUNNING");
console.log("SMARTBANK JAVASCRIPT IS LOADING!");
console.log("Current page:", window.location.href);
console.log("Registration form:", document.getElementById("registerForm"));
console.log("JavaScript is connected!");
console.log(document.getElementById("loginForm"));
const welcomeMessage = document.getElementById("welcomeMessage");
console.log(welcomeMessage);
if (welcomeMessage) {
    welcomeMessage.textContent = "Welcome to SmartBank! Manage your money with ease.";
}

const getStartedButton = document.getElementById("getStartedButton");
console.log(document.getElementById("getStartedButton"));
if (getStartedButton) {
    getStartedButton.addEventListener("click", function () {
        window.location.href = "register.html";
    });
}

const loginButton = document.getElementById("loginButton");
console.log(document.getElementById("loginButton"));
if (loginButton) {
    loginButton.addEventListener("click", function () {
        window.location.href = "login.html";
    });
}
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("message");

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(function(account) {
            return account.email === email && account.password === password;
        });

        if (user) {
            localStorage.setItem("currentUser", JSON.stringify(user));

            message.textContent = "Login successful!";

            window.location.href = "dashboard.html";
        } else {
            message.textContent = "Incorrect email or password.";
        }
    });
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        console.log("Registration button clicked!");
        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("message");
        console.log("Fullname:", document.getElementById("fullname"));
        console.log("Email:", document.getElementById("email"));
        console.log("Password:", document.getElementById("password"));
        console.log("Confirm password:", document.getElementById("confirmPassword"));
        console.log("Message:", document.getElementById("message")); 
        const users = JSON.parse(localStorage.getItem("users")) || [];

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            return;
        }

        if (password.length < 8) {
            message.textContent = "Password must have at least 8 characters.";
            return;
        }

        const existingUser = users.find(function(user) {
            return user.email === email;
        });

        if (existingUser) {
            message.textContent = "This email is already registered.";
            return;
        }

        const newUser = {
            fullname: fullname,
            email: email,
            password: password,
            balance: 0,
            savings: 0
        };

        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        message.textContent = "Account created successfully!";

        registerForm.reset();
    });
}
console.log("Registration form:");
console.log(document.getElementById("registerForm"));

const transferForm = document.getElementById("transferForm");

if (transferForm) {
    transferForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const recipient = document.getElementById("recipient").value.trim();
        const accountNumber = document.getElementById("account-number").value.trim();
        const amount = Number(document.getElementById("amount").value);
        const note = document.getElementById("note").value.trim();

        const message = document.getElementById("message");

        if (amount <= 0 || !Number.isFinite(amount)) {
            message.textContent = "Please enter a valid amount.";
            return;
        }

        message.textContent = "Transfer successful!";

        console.log("Recipient:", recipient);
        console.log("Account number:", accountNumber);
        console.log("Amount:", amount);
        console.log("Note:", note);

        transferForm.reset();
    });
}

console.log("Current page:", window.location.href);
console.log("Number of forms:", document.querySelectorAll("form").length);

console.log(window.location.href);
console.log(document.querySelectorAll("form").length);

const balanceDisplay = document.getElementById("balance");
const welcomeName = document.getElementById("welcomeName");
const accountHolder = document.getElementById("accountHolder");

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (balanceDisplay) {
    balanceDisplay.textContent = currentUser
        ? "KES " + Number(currentUser.balance).toFixed(2)
        : "KES 0.00";
}

if (welcomeName) {
    welcomeName.textContent = currentUser
        ? "Welcome, " + currentUser.fullname
        : "Welcome to SmartBank";
}

if (accountHolder) {
    accountHolder.textContent = currentUser
        ? currentUser.fullname
        : "Not logged in";
}
console.log("Account holder:", document.getElementById("accountHolder"));


const transactionsList = document.getElementById("transactions-list");

if (transactionsList) {
    const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    transactionsList.innerHTML = "";

    if (transactions.length === 0) {
        transactionsList.innerHTML =
            "<tr><td colspan='4'>No transactions yet.</td></tr>";
    } else {
        transactions.forEach(function(transaction) {
            const row = document.createElement("tr");

            const dateCell = document.createElement("td");
            dateCell.textContent = transaction.date;

            const descriptionCell = document.createElement("td");
            descriptionCell.textContent = transaction.description;

            const typeCell = document.createElement("td");
            typeCell.textContent = transaction.type;

            const amountCell = document.createElement("td");
            const amount = Number(transaction.amount);

            const isDeposit = transaction.type.toLowerCase() === "deposit";

            amountCell.textContent =
                (isDeposit ? "+" : "-") + "KES " + amount.toFixed(2);

            amountCell.className = isDeposit ? "income" : "expense";

            row.appendChild(dateCell);
            row.appendChild(descriptionCell);
            row.appendChild(typeCell);
            row.appendChild(amountCell);

            transactionsList.appendChild(row);
        });
    }
}


const depositBalanceDisplay = document.getElementById("deposit-balance");
const depositForm = document.getElementById("deposit-form");
const withdrawalForm = document.getElementById("withdrawal-form");
const recentHistory = document.getElementById("transaction-history");

if (depositForm && withdrawalForm) {

    let depositCurrentUser = JSON.parse(localStorage.getItem("currentUser"));

    function updateDepositPage() {
        depositCurrentUser = JSON.parse(localStorage.getItem("currentUser"));

        if (!depositCurrentUser) {
            depositBalanceDisplay.textContent = "Please log in first.";
            recentHistory.textContent = "Please log in to view transactions.";
            return;
        }

        depositBalanceDisplay.textContent =
            "KES " + Number(depositCurrentUser.balance).toFixed(2);

        const savedTransactions =
            JSON.parse(localStorage.getItem("transactions")) || [];

        recentHistory.innerHTML = "";

        if (savedTransactions.length === 0) {
            recentHistory.textContent = "No transactions yet.";
        } else {
            savedTransactions.slice(-5).reverse().forEach(function(transaction) {
                const item = document.createElement("p");

                item.textContent =
                    transaction.date + " - " +
                    transaction.description + " - KES " +
                    Number(transaction.amount).toFixed(2);

                recentHistory.appendChild(item);
            });
        }
    }

    function saveDepositTransaction(type, amount) {
        const savedTransactions =
            JSON.parse(localStorage.getItem("transactions")) || [];

        savedTransactions.push({
            date: new Date().toLocaleDateString(),
            description: type === "deposit" ? "Money deposited" : "Money withdrawn",
            type: type,
            amount: amount
        });

        localStorage.setItem("transactions", JSON.stringify(savedTransactions));

    
        localStorage.setItem(
            "currentUser",
            JSON.stringify(depositCurrentUser)
        );

        let registeredUsers =
            JSON.parse(localStorage.getItem("users")) || [];

        registeredUsers = registeredUsers.map(function(user) {
            if (user.email === depositCurrentUser.email) {
                return depositCurrentUser;
            }
            return user;
        });

        localStorage.setItem("users", JSON.stringify(registeredUsers));

        updateDepositPage();
    }

    depositForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const amount = Number(document.getElementById("deposit-amount").value);

        if (!depositCurrentUser) {
            alert("Please log in first.");
            return;
        }

        if (!Number.isFinite(amount) || amount <= 0) {
            alert("Enter a valid deposit amount.");
            return;
        }

        depositCurrentUser.balance =
            Number(depositCurrentUser.balance) + amount;

        saveDepositTransaction("deposit", amount);

        depositForm.reset();
        alert("Deposit successful!");
    });

    withdrawalForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const amount = Number(document.getElementById("withdrawal-amount").value);

        if (!depositCurrentUser) {
            alert("Please log in first.");
            return;
        }

        if (!Number.isFinite(amount) || amount <= 0) {
            alert("Enter a valid withdrawal amount.");
            return;
        }

        if (amount > Number(depositCurrentUser.balance)) {
            alert("Insufficient balance!");
            return;
        }

        depositCurrentUser.balance =
            Number(depositCurrentUser.balance) - amount;

        saveDepositTransaction("withdrawal", amount);

        withdrawalForm.reset();
        alert("Withdrawal successful!");
    });

    updateDepositPage();
}
console.log(JSON.parse(localStorage.getItem("currentUser")));
console.log(document.getElementById("deposit-form"));

const savingsGoalForm = document.getElementById("savings-goal-form");
const addSavingsForm = document.getElementById("add-savings-form");

if (savingsGoalForm && addSavingsForm) {

    let savingsUser = JSON.parse(localStorage.getItem("currentUser"));
    const savingsMessage = document.getElementById("savings-message");

    function saveSavingsUser() {
        localStorage.setItem("currentUser", JSON.stringify(savingsUser));

        let users = JSON.parse(localStorage.getItem("users")) || [];

        users = users.map(function(user) {
            if (user.email === savingsUser.email) {
                return savingsUser;
            }
            return user;
        });

        localStorage.setItem("users", JSON.stringify(users));
    }

    function updateSavingsDisplay() {
        savingsUser = JSON.parse(localStorage.getItem("currentUser"));

        if (!savingsUser) {
            savingsMessage.textContent = "Please log in first.";
            return;
        }

        const goal = savingsUser.goalName || "No goal set";
        const target = Number(savingsUser.savingsGoal) || 0;
        const current = Number(savingsUser.savings) || 0;
        const remaining = Math.max(0, target - current);

        document.getElementById("display-goal").textContent = goal;

        document.getElementById("display-target").textContent =
            "KES " + target.toFixed(2);

        document.getElementById("display-savings").textContent =
            "KES " + current.toFixed(2);

        document.getElementById("display-remaining").textContent =
            "KES " + remaining.toFixed(2);

        const percentage = target > 0
            ? Math.min((current / target) * 100, 100)
            : 0;

        document.getElementById("savings-progress-fill").style.width =
            percentage + "%";

        document.getElementById("savings-percentage").textContent =
            percentage.toFixed(1) + "% of your savings goal completed";
    }

    savingsGoalForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!savingsUser) {
            savingsMessage.textContent = "Please log in first.";
            return;
        }

        const goalName = document.getElementById("goal-name").value.trim();
        const target = Number(document.getElementById("target-amount").value);

        if (!goalName || !Number.isFinite(target) || target <= 0) {
            savingsMessage.textContent = "Please enter a valid savings goal.";
            return;
        }

        savingsUser.goalName = goalName;
        savingsUser.savingsGoal = target;

        saveSavingsUser();

        savingsMessage.textContent = "Savings goal saved successfully!";

        savingsGoalForm.reset();
        updateSavingsDisplay();
    });

    addSavingsForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!savingsUser) {
            savingsMessage.textContent = "Please log in first.";
            return;
        }

        const amount = Number(document.getElementById("savings-amount").value);

        if (!Number.isFinite(amount) || amount <= 0) {
            savingsMessage.textContent = "Enter a valid amount.";
            return;
        }

        if (amount > Number(savingsUser.balance)) {
            savingsMessage.textContent = "Insufficient account balance!";
            return;
        }

        savingsUser.balance = Number(savingsUser.balance) - amount;
        savingsUser.savings = Number(savingsUser.savings || 0) + amount;

        saveSavingsUser();

        const transactions =
            JSON.parse(localStorage.getItem("transactions")) || [];

        transactions.push({
            date: new Date().toLocaleDateString(),
            description: "Savings contribution",
            type: "withdrawal",
            amount: amount
        });

        localStorage.setItem("transactions", JSON.stringify(transactions));

        savingsMessage.textContent = "Money added to savings successfully!";

        addSavingsForm.reset();
        updateSavingsDisplay();
    });

    updateSavingsDisplay();
}
console.log("Savings page loaded");
console.log("Goal form:", document.getElementById("savings-goal-form"));
console.log("Add savings form:", document.getElementById("add-savings-form"));
console.log("Savings user:", localStorage.getItem("currentUser"));