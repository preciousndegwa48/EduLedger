// EduLedger - Glorious Kids Education Centre
// "Springs of Excellence" - Saika, Nairobi
// Built by Precious Ndegwa
// Built with HTML, CSS, JavaScript + LocalStorage

let records = JSON.parse(localStorage.getItem("eduleder_records") || "[]");
let currentSMS = "";
let currentWhatsApp = "";
let currentPhone = "";

function generate() {
  let name = document.getElementById("student").value.trim();
  let className = document.getElementById("className").value.trim();
  let term = document.getElementById("term").value;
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
  if (!phone) {
    alert("Please enter Parent Phone so we can send SMS / WhatsApp in 1 tap.");
    return;
  }

  let balance = total - paid;
  let receiptNo = "EDU-" + String(records.length + 1).padStart(3, "0");
  let date = new Date().toLocaleDateString("en-KE");

  // 1. SMS Message - SHORT, because SMS costs money
  currentSMS = `Glorious Kids Education Centre, Saika - EduLedger: Received KSh ${paid} for ${name} (${className}, ${term}) via ${method} on ${date}. Balance: KSh ${balance}. Receipt No: ${receiptNo}. Springs of Excellence. Thank you.`;

  // 2. WhatsApp Message - PRETTY RECEIPT, because WhatsApp is FREE
  // *bold* works in WhatsApp
  currentWhatsApp = `*📒 GLORIOUS KIDS EDUCATION CENTRE*\n*Springs of Excellence - Saika, Nairobi*\n--------------------------------\n*OFFICIAL RECEIPT*\n--------------------------------\n*Receipt No:* ${receiptNo}\n*Date:* ${date}\n*Student:* ${name}\n*Class:* ${className}\n*Term:* ${term}\n*Method:* ${method}\n*Total Fees:* KSh ${total}\n*Paid:* KSh ${paid}\n*Balance:* KSh ${balance}\n--------------------------------\nThank you for choosing Glorious Kids!\n*Springs of Excellence*\nEduLedger by Precious Ndegwa`;

  currentPhone = phone;

  document.getElementById("receipt").style.display = "block";
  document.getElementById("receipt").innerHTML = `
    <h3 style="margin:0; color:#16a34a; text-align:center;">Glorious Kids Education Centre</h3>
    <p style="margin:0; text-align:center; font-size:13px; font-style:italic;">"Springs of Excellence" • Saika, Nairobi</p>
    <p style="margin:0; text-align:center; font-size:12px;">EduLedger Receipt • One Entry. One Truth.</p>
    <hr>
    <b>Receipt No:</b> ${receiptNo}<br>
    <b>Date:</b> ${date}<br>
    <b>Student:</b> ${name} (${className})<br>
    <b>Term:</b> ${term}<br>
    <b>Parent Phone:</b> ${phone}<br>
    <b>Method:</b> ${method}<br>
    <b>Total Fees:</b> KSh ${total}<br>
    <b>Paid:</b> KSh ${paid}<br>
    <b>Balance:</b> <b>KSh ${balance}</b><br><br>
    <i> Message to parent:</i><br>
    <span style="background:#f0fdf4; padding:8px; display:block; border-radius:8px;">${currentSMS}</span>
    <p style="text-align:center; font-size:12px; margin-top:10px;">Thank you for choosing Glorious Kids Education Centre<br><i>"Springs of Excellence"</i><br><small>System built by Precious Ndegwa</small></p>
  `;

  document.getElementById("sendBtn").style.display = "block";
  document.getElementById("whatsappBtn").style.display = "block";
  document.getElementById("copyBtn").style.display = "block";

  // Save record
  records.push({ name, className, term, phone, total, paid, balance, method, receiptNo, date });
  localStorage.setItem("eduleder_records", JSON.stringify(records));
  showRecords();

  // Clear paid field for next student
  document.getElementById("paid").value = "";
}

function sendSMS() {
  // 1-Tap SMS: Opens SMS app with number + message already filled
  // Teacher just taps SEND. No copy-paste. No forgetting.
  let phone = currentPhone || document.getElementById("phone").value.trim();

  if (!phone) {
    alert("Please enter Parent Phone number first, e.g 0722000001");
    return;
  }

  // Convert 0722... to +254722... for SMS app
  let cleanPhone = phone;
  if (phone.startsWith("0")) {
    cleanPhone = "+254" + phone.slice(1);
  }

  window.location.href = `sms:${cleanPhone}?body=${encodeURIComponent(currentSMS)}`;
}

function sendWhatsApp() {
  // WhatsApp: Opens WhatsApp with parent number + PRETTY RECEIPT already filled
  // Free, no SMS cost. Teacher just taps SEND in WhatsApp.
  let phone = currentPhone || document.getElementById("phone").value.trim();

  if (!phone) {
    alert("Please enter Parent Phone number first, e.g 0722000001");
    return;
  }

  // WhatsApp needs 254722... format, NO + , NO spaces
  let cleanPhone = phone.replace(/\s/g, "").replace("+", "");
  if (cleanPhone.startsWith("0")) {
    cleanPhone = "254" + cleanPhone.slice(1);
  }

  window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(currentWhatsApp)}`, "_blank");
}

function copySMS() {
  navigator.clipboard.writeText(currentSMS).then(() => {
    alert("Message copied! Now open SMS / WhatsApp, paste and send to parent.");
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
      <b>${r.receiptNo}</b> - ${r.name} (${r.className}, ${r.term || "Term 1"})<br>
      Paid: KSh ${r.paid} via ${r.method} | Balance: KSh ${r.balance}<br>
      <small>${r.date}</small>
    </div>
  `).join("");
}

function clearAll() {
  if (confirm("Are you sure you want to delete ALL records? This cannot be undone.")) {
    records = [];
    localStorage.removeItem("eduleder_records");
    showRecords();
    document.getElementById("receipt").style.display = "none";
    document.getElementById("sendBtn").style.display = "none";
    document.getElementById("whatsappBtn").style.display = "none";
    document.getElementById("copyBtn").style.display = "none";
  }
}

showRecords();
