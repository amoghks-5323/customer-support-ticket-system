from flask import Flask, request, jsonify, render_template
from database import get_db_connection

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/health")
def health():
    return jsonify({
        "message": "Customer Support Ticket Management API",
        "status": "Running"
    })
@app.route("/tickets", methods=["GET"])
def get_tickets():
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    cursor.execute("SELECT * FROM tickets")
    tickets = cursor.fetchall()

    cursor.close()
    connection.close()

    return jsonify(tickets)

@app.route("/tickets", methods=["POST"])
def create_ticket():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON data"}), 400

    required_fields = {
        "customer_name": 100,
        "email": 150,
        "subject": 200
    }

    for field, limit in required_fields.items():
        value = data.get(field)

        if not isinstance(value, str) or not value.strip():
            return jsonify({"error": field + " is required"}), 400

        if len(value) > limit:
            return jsonify({"error": field + " is too long"}), 400

    if "@" not in data["email"]:
        return jsonify({"error": "Invalid email address"}), 400

    if data.get("priority", "Medium") not in ["Low", "Medium", "High"]:
        return jsonify({"error": "Invalid priority"}), 400

    if not isinstance(data.get("description", ""), str):
        return jsonify({"error": "Invalid description"}), 400

    connection = get_db_connection()
    cursor = connection.cursor()

    query = """
        INSERT INTO tickets
        (customer_name, email, subject, description, priority)
        VALUES (%s, %s, %s, %s, %s)
    """

    values = (
        data["customer_name"],
        data["email"],
        data["subject"],
        data.get("description", ""),
        data.get("priority", "Medium")
    )

    cursor.execute(query, values)
    connection.commit()

    ticket_id = cursor.lastrowid

    cursor.close()
    connection.close()

    return jsonify({
        "message": "Ticket created successfully",
        "ticket_id": ticket_id
    }), 201
@app.route("/tickets/<int:ticket_id>/status", methods=["PATCH"])
def update_status(ticket_id):
    data = request.get_json(silent=True) or {}
    status = data.get("status")

    allowed_statuses = ["Open", "In Progress", "Resolved", "Closed"]

    if status not in allowed_statuses:
        return jsonify({"error": "Invalid status"}), 400

    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute(
        "SELECT id FROM tickets WHERE id = %s",
        (ticket_id,)
    )

    if cursor.fetchone() is None:
        cursor.close()
        connection.close()
        return jsonify({"error": "Ticket not found"}), 404

    cursor.execute(
        "UPDATE tickets SET status = %s WHERE id = %s",
        (status, ticket_id)
    )

    connection.commit()
    cursor.close()
    connection.close()

    return jsonify({"message": "Status updated successfully"})
@app.route("/tickets/<int:ticket_id>/assign", methods=["PATCH"])
def assign_ticket(ticket_id):
    data = request.get_json(silent=True) or {}
    agent = data.get("assigned_to")

    if not isinstance(agent, str) or not agent.strip():
        return jsonify({"error": "Agent name is required"}), 400

    if len(agent) > 100:
        return jsonify({"error": "Agent name is too long"}), 400

    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute(
        "SELECT id FROM tickets WHERE id = %s",
        (ticket_id,)
    )

    if cursor.fetchone() is None:
        cursor.close()
        connection.close()
        return jsonify({"error": "Ticket not found"}), 404

    cursor.execute(
        "UPDATE tickets SET assigned_to = %s WHERE id = %s",
        (agent.strip(), ticket_id)
    )

    connection.commit()
    cursor.close()
    connection.close()

    return jsonify({"message": "Ticket assigned successfully"})
@app.route("/tickets/<int:ticket_id>", methods=["DELETE"])
def delete_ticket(ticket_id):
    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute(
        "DELETE FROM tickets WHERE id = %s",
        (ticket_id,)
    )

    deleted = cursor.rowcount
    connection.commit()

    cursor.close()
    connection.close()

    if deleted == 0:
        return jsonify({"error": "Ticket not found"}), 404

    return jsonify({"message": "Ticket deleted successfully"})

if __name__ == "__main__":
    app.run(debug=False)