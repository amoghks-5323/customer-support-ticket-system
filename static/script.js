
// Store tickets retrieved from the backend
let tickets = [];

// Retrieve tickets from Flask API
async function loadTickets() {
    try {
        const response = await fetch("/tickets");

        if (!response.ok) {
            throw new Error("Unable to retrieve tickets");
        }

        tickets = await response.json();

        updateDashboard();
        updateAnalytics();
        filterTickets();

    } catch (error) {
        console.error(error);

        document.getElementById("ticket-table").innerHTML =
            '<tr><td colspan="6">Unable to load tickets. Check database connection.</td></tr>';

        [
            "total-tickets",
            "open-tickets",
            "progress-tickets",
            "resolved-tickets"
        ].forEach(id => {
            document.getElementById(id).textContent = "-";
        });
    }
}

// Update dashboard statistics
function updateDashboard() {
document.getElementById("closed-tickets").textContent =
    tickets.filter(t => t.status === "Closed").length;

    document.getElementById("total-tickets").textContent =
        tickets.length;

    document.getElementById("open-tickets").textContent =
        tickets.filter(t => t.status === "Open").length;

    document.getElementById("progress-tickets").textContent =
        tickets.filter(t => t.status === "In Progress").length;

    document.getElementById("resolved-tickets",
"closed-tickets").textContent =
        tickets.filter(t => t.status === "Resolved").length;
}

// Display tickets in the table
function displayTickets(ticketList) {

    const table = document.getElementById("ticket-table");

    table.replaceChildren();

    if (ticketList.length === 0) {
        table.innerHTML =
            '<tr><td colspan="6">No tickets found</td></tr>';
        return;
    }

    ticketList.forEach(ticket => {

        const row = document.createElement("tr");

        const values = [
            "#" + ticket.id,
            ticket.subject,
            ticket.customer_name,
            ticket.priority,
            ticket.status,
            ""
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            cell.textContent = value ?? "";

            if (index === 3) {
                cell.className =
                    "priority-" +
                    String(value).toLowerCase();
            }

            if (index === 4) {

                const statusClasses = {
                    "Open": "status-open",
                    "In Progress": "status-progress",
                    "Resolved": "status-resolved",
                    "Closed": "status-closed"
                };

                const badge = document.createElement("span");

                badge.className =
                    "status " + (statusClasses[value] || "");

                badge.textContent = value;

                cell.replaceChildren(badge);
            }

            if (index === 5) {
    createTicketActions(cell, ticket);
}

row.appendChild(cell);
        });

        table.appendChild(row);
    });
}

// Search and filter tickets
function filterTickets() {

    const search = document.getElementById("search")
        .value.toLowerCase().trim();

    const status = document.getElementById("status-filter")
        .value;

    const filtered = tickets.filter(ticket => {

        const matchesSearch = [
            ticket.id,
            ticket.subject,
            ticket.customer_name,
            ticket.email,
            ticket.priority
        ].some(value =>
            String(value ?? "").toLowerCase().includes(search)
        );

        const matchesStatus =
            status === "" || ticket.status === status;

        return matchesSearch && matchesStatus;
    });

    displayTickets(filtered);
}

// Search and dropdown event listeners
document.getElementById("search")
    .addEventListener("input", filterTickets);

document.getElementById("status-filter")
    .addEventListener("change", filterTickets);

// Add Closed status supported by backend
document.getElementById("status-filter")
    .add(new Option("Closed", "Closed"));

// Sidebar navigation
document.querySelectorAll(".sidebar nav a")
    .forEach(link => {

        link.addEventListener("click", function () {

            document.querySelectorAll(".sidebar nav a")
                .forEach(item => {
                    item.classList.remove("active");
                });

            this.classList.add("active");

            document.getElementById("status-filter").value =
                this.dataset.filter || "";

            filterTickets();
        });
    });

// Load tickets when dashboard opens
loadTickets();

// New Ticket Modal
const modal = document.getElementById("ticket-modal");
const ticketForm = document.getElementById("ticket-form");
const formMessage = document.getElementById("form-message");

// Open popup
document.getElementById("new-ticket-btn")
    .addEventListener("click", () => {
        ticketForm.reset();
        formMessage.textContent = "";
        modal.showModal();
    });

// Close popup
document.getElementById("close-modal")
    .addEventListener("click", () => {
        modal.close();
    });

document.getElementById("cancel-ticket")
    .addEventListener("click", () => {
        modal.close();
    });

// Create new ticket
ticketForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const submitButton =
        ticketForm.querySelector('button[type="submit"]');

    const ticketData = {
        customer_name: document
            .getElementById("customer-name").value.trim(),

        email: document
            .getElementById("customer-email").value.trim(),

        subject: document
            .getElementById("ticket-subject").value.trim(),

        description: document
            .getElementById("ticket-description").value.trim(),

        priority: document
            .getElementById("ticket-priority").value
    };

    formMessage.textContent = "";
    submitButton.disabled = true;
    submitButton.textContent = "Creating...";

    try {

        const response = await fetch("/tickets", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(ticketData)
        });

        if (!response.ok) {
            const result = await response.json().catch(() => ({}));

            throw new Error(
                result.error || "Unable to create ticket"
            );
        }

        ticketForm.reset();
        modal.close();

        document.getElementById("search").value = "";
        document.getElementById("status-filter").value = "";

        await loadTickets();

        alert("Ticket created successfully!");

    } catch (error) {

        formMessage.textContent = error.message;

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Create Ticket";
    }
});

// Ticket Management Actions
function createTicketActions(cell, ticket) {

    // Status dropdown
    const statusSelect = document.createElement("select");

    const statuses = [
        "Open",
        "In Progress",
        "Resolved",
        "Closed"
    ];

    statuses.forEach(status => {
        statusSelect.add(new Option(status, status));
    });

    statusSelect.value = ticket.status;
    statusSelect.setAttribute("aria-label", "Ticket status");

    statusSelect.addEventListener("change", async () => {

        statusSelect.disabled = true;

        try {
            await ticketRequest(
                `/tickets/${ticket.id}/status`,
                "PATCH",
                { status: statusSelect.value }
            );

            await loadTickets();

        } catch (error) {
            alert(error.message);
            statusSelect.value = ticket.status;
        } finally {
            statusSelect.disabled = false;
        }
    });

    // Assign agent button
    const assignButton = document.createElement("button");

    assignButton.textContent = "Assign";
    assignButton.className = "edit-btn";

    assignButton.addEventListener("click", async () => {

        const agent = prompt(
            "Enter agent name:",
            ticket.assigned_to || ""
        );

        if (!agent || !agent.trim()) {
            return;
        }

        assignButton.disabled = true;

        try {
            await ticketRequest(
                `/tickets/${ticket.id}/assign`,
                "PATCH",
                { assigned_to: agent.trim() }
            );

            await loadTickets();

        } catch (error) {
            alert(error.message);
        } finally {
            assignButton.disabled = false;
        }
    });

    // Delete ticket button
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", async () => {

        const confirmed = confirm(
            `Are you sure you want to delete ticket #${ticket.id}?`
        );

        if (!confirmed) {
            return;
        }

        deleteButton.disabled = true;

        try {
            await ticketRequest(
                `/tickets/${ticket.id}`,
                "DELETE"
            );

            await loadTickets();

        } catch (error) {
            alert(error.message);
        } finally {
            deleteButton.disabled = false;
        }
    });

    // Display assigned agent
    const agentLabel = document.createElement("p");

    agentLabel.className = "agent-label";

    agentLabel.textContent =
        "Agent: " + (ticket.assigned_to || "Unassigned");

    cell.appendChild(statusSelect);
    cell.appendChild(assignButton);
    cell.appendChild(deleteButton);
    cell.appendChild(agentLabel);
}

// Reusable API request function
async function ticketRequest(url, method, data) {

    const options = { method: method };

    if (data !== undefined) {

        options.headers = {
            "Content-Type": "application/json"
        };

        options.body = JSON.stringify(data);
    }

    const response = await fetch(url, options);

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            result.error || "Ticket operation failed"
        );
    }

    return result;
}

// Dashboard Analytics

function updateAnalytics() {

    const total = tickets.length;

    const statuses = [
        { name: "Open", color: "#f59e0b" },
        { name: "In Progress", color: "#8b5cf6" },
        { name: "Resolved", color: "#22c55e" },
        { name: "Closed", color: "#94a3b8" }
    ];

    document.getElementById("chart-total").textContent = total;

    const legend = document.getElementById("status-legend");

    legend.replaceChildren();

    let start = 0;
    const segments = [];

    statuses.forEach(status => {

        const count = tickets.filter(
            ticket => ticket.status === status.name
        ).length;

        const percentage = total
            ? (count / total) * 100
            : 0;

        segments.push(
            `${status.color} ${start}% ${start + percentage}%`
        );

        start += percentage;

        const item = document.createElement("div");
        item.className = "legend-item";

        const dot = document.createElement("span");
        dot.className = "legend-dot";
        dot.style.background = status.color;

        const label = document.createElement("span");
        label.textContent = `${status.name}: ${count}`;

        item.append(dot, label);
        legend.appendChild(item);
    });

    const chart = document.getElementById("status-chart");

    chart.style.background = total
        ? `conic-gradient(${segments.join(",")})`
        : "#e2e8f0";

    // Priority Chart

    const priorities = [
        { name: "High", color: "#ef4444" },
        { name: "Medium", color: "#f59e0b" },
        { name: "Low", color: "#22c55e" }
    ];

    const priorityChart =
        document.getElementById("priority-chart");

    priorityChart.replaceChildren();

    priorities.forEach(priority => {

        const count = tickets.filter(
            ticket => ticket.priority === priority.name
        ).length;

        const percentage = total
            ? (count / total) * 100
            : 0;

        const container = document.createElement("div");

        const header = document.createElement("div");
        header.className = "bar-header";

        const name = document.createElement("span");
        name.textContent = priority.name;

        const value = document.createElement("span");
        value.textContent =
            `${count} tickets (${percentage.toFixed(0)}%)`;

        header.append(name, value);

        const track = document.createElement("div");
        track.className = "bar-track";

        const fill = document.createElement("div");
        fill.className = "bar-fill";
        fill.style.width = `${percentage}%`;
        fill.style.background = priority.color;

        track.appendChild(fill);
        container.append(header, track);

        priorityChart.appendChild(container);
    });
}


