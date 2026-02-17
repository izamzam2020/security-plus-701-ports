/**
 * Security+ 701 Ports Quiz — Application logic
 */

(function () {
  "use strict";

  const PORTS_DATA = [
    { service: "HTTP", ports: ["80"], protocol: "TCP" },
    { service: "HTTPS", ports: ["443"], protocol: "TCP" },
    { service: "SSH", ports: ["22"], protocol: "TCP" },
    { service: "SFTP", ports: ["22"], protocol: "TCP" },
    { service: "DNS", ports: ["53"], protocol: "TCP/UDP" },
    { service: "POP3", ports: ["110"], protocol: "TCP" },
    { service: "POP3S", ports: ["995"], protocol: "TCP" },
    { service: "IMAP", ports: ["143"], protocol: "TCP" },
    { service: "IMAPS", ports: ["993"], protocol: "TCP" },
    { service: "NTP", ports: ["123"], protocol: "UDP" },
    { service: "SMTP", ports: ["25"], protocol: "TCP" },
    { service: "RDP", ports: ["3389"], protocol: "TCP" },
    { service: "SMB", ports: ["445"], protocol: "TCP" },
    { service: "FTP", ports: ["20", "21", "20/21", "21/20"], protocol: "TCP" },
    { service: "Kerberos", ports: ["88"], protocol: "TCP/UDP" },
    { service: "SNMP", ports: ["161"], protocol: "UDP" },
    { service: "TFTP", ports: ["69"], protocol: "UDP" },
    { service: "IPSec IKE", ports: ["500"], protocol: "UDP" },
    { service: "IPSec NAT-T", ports: ["4500"], protocol: "UDP" },
    { service: "FTPS", ports: ["990"], protocol: "TCP" },
    { service: "SNMP Trap", ports: ["162"], protocol: "UDP" },
    { service: "SMTPS", ports: ["465"], protocol: "TCP" },
    { service: "Syslog", ports: ["514"], protocol: "UDP" },
    { service: "Telnet", ports: ["23"], protocol: "TCP" },
    { service: "PostgreSQL", ports: ["5432"], protocol: "TCP" },
    { service: "MySQL", ports: ["3306"], protocol: "TCP" },
    { service: "LDAP", ports: ["389"], protocol: "TCP" },
    { service: "LDAPS", ports: ["636"], protocol: "TCP" },
    { service: "Windows Print Server", ports: ["515"], protocol: "TCP" },
  ];

  let shuffledData = [];
  let quizSubmitted = false;

  function $(id) {
    return document.getElementById(id);
  }

  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function normalizePort(input) {
    return input.trim().replace(/\s+/g, "").replace(/,/g, "/").replace(/-/g, "/");
  }

  function isPortCorrect(input, correctPorts) {
    const normalized = normalizePort(input);
    for (const port of correctPorts) {
      if (normalized === port) return true;
    }
    if (correctPorts.length > 1) {
      const parts = normalized.split("/").sort();
      const validParts = correctPorts.filter((p) => !p.includes("/")).sort();
      if (parts.length === validParts.length && parts.every((p, i) => p === validParts[i])) {
        return true;
      }
    }
    return false;
  }

  function normalizeProtocol(input) {
    return input.trim().toUpperCase().replace(/\s+/g, "").replace(/-/g, "/");
  }

  function isProtocolCorrect(input, correctProtocol) {
    const normalized = normalizeProtocol(input);
    const correct = correctProtocol.toUpperCase();
    if (normalized === correct) return true;
    if (correct === "TCP/UDP" || correct === "UDP/TCP") {
      return (
        normalized === "TCP/UDP" ||
        normalized === "UDP/TCP" ||
        normalized === "TCPUDP" ||
        normalized === "UDPTCP"
      );
    }
    return false;
  }

  function getDisplayPort(item) {
    const ports = item.ports.filter((p) => !p.includes("/"));
    return ports.length > 1 ? ports.join("/") : ports[0];
  }

  function startQuiz() {
    const count = parseInt($("questionCount").value, 10);
    const settingsCard = $("settingsCard");
    if (settingsCard) settingsCard.classList.add("u-hidden");
    $("quizCard").classList.remove("u-hidden");
    initQuiz(count);
  }

  function initQuiz(count) {
    const allShuffled = shuffle(PORTS_DATA);
    shuffledData = allShuffled.slice(0, count);
    quizSubmitted = false;

    const tbody = $("quizBody");
    tbody.innerHTML = "";

    shuffledData.forEach((item, index) => {
      const row = document.createElement("tr");
      row.id = "row-" + index;
      row.innerHTML =
        "<td class=\"service-name\">" +
        escapeHtml(item.service) +
        "</td>" +
        "<td class=\"input-cell\">" +
        "<input type=\"text\" class=\"quiz-input\" id=\"port-" +
        index +
        "\" placeholder=\"Port\" autocomplete=\"off\">" +
        "<div class=\"correct-answer\" id=\"port-answer-" +
        index +
        "\"></div>" +
        "</td>" +
        "<td class=\"input-cell\">" +
        "<select class=\"quiz-input\" id=\"protocol-" +
        index +
        "\">" +
        "<option value=\"\" disabled selected>Select...</option>" +
        "<option value=\"TCP\">TCP</option>" +
        "<option value=\"UDP\">UDP</option>" +
        "<option value=\"TCP/UDP\">TCP/UDP</option>" +
        "</select>" +
        "<div class=\"correct-answer\" id=\"protocol-answer-" +
        index +
        "\"></div>" +
        "</td>";
      tbody.appendChild(row);
    });

    $("submitBtn").classList.remove("u-hidden");
    $("restartBtn").classList.add("u-hidden");
    $("results").classList.remove("show");
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function submitQuiz() {
    if (quizSubmitted) return;
    quizSubmitted = true;

    let correct = 0;
    const total = shuffledData.length * 2;

    shuffledData.forEach((item, index) => {
      const portInput = $("port-" + index);
      const protocolInput = $("protocol-" + index);
      const row = $("row-" + index);
      const portAnswer = $("port-answer-" + index);
      const protocolAnswer = $("protocol-answer-" + index);

      const portCorrect = isPortCorrect(portInput.value, item.ports);
      const protocolCorrect = isProtocolCorrect(protocolInput.value, item.protocol);

      portInput.disabled = true;
      protocolInput.disabled = true;

      setTimeout(function () {
        if (portCorrect) {
          portInput.classList.add("correct");
          correct++;
        } else {
          portInput.classList.add("incorrect");
          portAnswer.textContent = "Correct: " + getDisplayPort(item);
          portAnswer.classList.add("show");
          row.classList.add("shake");
        }

        if (protocolCorrect) {
          protocolInput.classList.add("correct");
          correct++;
        } else {
          protocolInput.classList.add("incorrect");
          protocolAnswer.textContent = "Correct: " + item.protocol;
          protocolAnswer.classList.add("show");
        }

        if (portCorrect && protocolCorrect) {
          row.classList.add("correct");
        } else {
          row.classList.add("incorrect");
        }
      }, index * 80);
    });

    setTimeout(function () {
      showResults(correct, total);
    }, shuffledData.length * 80 + 300);

    $("submitBtn").classList.add("u-hidden");
    $("restartBtn").classList.remove("u-hidden");
  }

  function showResults(correct, total) {
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    const results = $("results");
    const scoreDisplay = $("scoreDisplay");
    const scoreLabel = $("scoreLabel");
    const gradeDisplay = $("gradeDisplay");

    scoreDisplay.textContent = percentage + "%";
    scoreLabel.textContent = correct + " / " + total + " correct";

    let grade, gradeClass;
    if (percentage >= 90) {
      grade = "Excellent!";
      gradeClass = "excellent";
    } else if (percentage >= 75) {
      grade = "Good Job!";
      gradeClass = "good";
    } else if (percentage >= 60) {
      grade = "Needs Work";
      gradeClass = "needs-work";
    } else {
      grade = "Keep Studying";
      gradeClass = "study-more";
    }

    gradeDisplay.textContent = grade;
    gradeDisplay.className = "grade " + gradeClass;

    results.classList.add("show");
    results.classList.add("pulse");
  }

  function restartQuiz() {
    $("quizCard").classList.add("u-hidden");
    const settingsCard = $("settingsCard");
    if (settingsCard) settingsCard.classList.remove("u-hidden");
    $("results").classList.remove("show");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindEvents() {
    const startBtn = document.querySelector("[data-action='start']");
    if (startBtn) startBtn.addEventListener("click", startQuiz);

    const submitBtn = $("submitBtn");
    if (submitBtn) submitBtn.addEventListener("click", submitQuiz);

    const restartBtn = $("restartBtn");
    if (restartBtn) restartBtn.addEventListener("click", restartQuiz);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindEvents);
  } else {
    bindEvents();
  }
})();
