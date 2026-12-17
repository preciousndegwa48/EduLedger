// EduLedger - One Entry. One Truth.
// Built with HTML, CSS, JavaScript + LocalStorage

let records = JSON.parse(localStorage.getItem("eduledger_records") || "[]");
let currentSMS = "";

function generate() {
  let name = document.getElementById("student").value.trim();
  let className = document.getElementById("className").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let total = Number(document.getElementById("total").value);
  let paid = Number(document.getElementById("paid").value);
  let method = document.getElementById("method").value;

  // Validation - stop wrong records
  if (!name || !total || !paid) {
    alert("Please fill Student Name, Total Fees and Amount Paid.");
    return;
  }
  if (paid < 0 || total < 0) {
    alert("Amount cannot be negative.");
    return;
  }
  if (paid > total) {
    alert("Paid amount cannot be more than Total Fees. Please check.");
    return;
  }

  let balance = total - paid;
  let receiptNo = "EDU-" + String(records.length + 1).padStart(3, "0");
  let date = new Date().toLocaleDateString("en-KE");

  // SMS Template - works on kabambe, no internet needed
  currentSMS = `EduLedger: Received KSh ${paid} for ${name} (${className}) via ${method} on ${date}. Balance: KSh ${balance}. Receipt No: ${receiptNo}. Thank you.`;

  document.getElementById("receipt").style.display = "block";
  document.getElementById("receipt").innerHTML = `
    <h3 style="margin:0; color:#16a34a">✅ RECEIPT</h3>
    <b>Receipt No:</b> ${receiptNo}<br>
    <b>Date:</b> ${date}<br>
    <b>Student:</b> ${name} (${className})<br>
    <b>Parent Phone:</b> ${phone || "Not provided"}<br>
    <b>Method:</b> ${method}<br>
    <b>Total Fees:</b> KSh ${total}<br>
    <b>Paid:</b> KSh ${paid}<br>
    <b>Balance:</b> <b>KSh ${balance}</b><br><br>
    <i> SMS to parent:</i><br>
    <span style="background:#f0fdf4; padding:8px; display:block; border-radius:8px;">${currentSMS}</span>
  `;

  document.getElementById("copyBtn").style.display = "block";

  // Save record
  records.push({ name, className, phone, total, paid, balance, method, receiptNo, date });
  localStorage.setItem("eduledger_records", JSON.stringify(records));
  showRecords();

  // Clear paid field for next student
  document.getElementById("paid").value = "";
}

function copySMS() {
  navigator.clipboard.writeText(currentSMS).then(() => {
    alert("SMS copied! Now open SMS app, paste and send to parent.");
  });
}

function showRecords() {
  let query = document.getElementById("search").value.toLowerCase();
  let filtered = records.filter(r => r.name.toLowerCase().includes(query));

  if (filtered.length === 0) {
    document.getElementById("records").innerHTML = "<p>No records yet. Record your first payment above.</p>";
    return;
  }

  // Show newest first
  document.getElementById("records").innerHTML = filtered.reverse().map(r => `
    <div class="record-item">
      <b>${r.receiptNo}</b> - ${r.name} (${r.className})<br>
      Paid: KSh ${r.paid} via ${r.method} | Balance: KSh ${r.balance}<br>
      <small>${r.date}</small>
    </div>
  `).join("");
}

function clearAll() {
  if (confirm("Are you sure you want to delete ALL records? This cannot be undone.")) {
    records = [];
    localStorage.removeItem("eduledger_records");
    showRecords();
    document.getElementById("receipt").style.display = "none";
    document.getElementById("copyBtn").style.display = "none";
  }
}

showRecords();
