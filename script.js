// Load from local storage or empty array
let chats = JSON.parse(localStorage.getItem("chats")) || [];

function addChat() {
    const msg = document.getElementById("msgInput").value;
    const date = document.getElementById("dateInput").value;

    if (msg === "" || date === "") {
        alert("Enter message and date!");
        return;
    }

    chats.push({ message: msg, date: date });

    // Save data
    localStorage.setItem("chats", JSON.stringify(chats));

    alert("Chat added!");
}

function findChat() {
    const selectedDate = document.getElementById("dateInput").value;
    const chatBox = document.getElementById("chatBox");

    chatBox.innerHTML = "";

    const result = chats.filter(chat => chat.date === selectedDate);

    if (result.length === 0) {
        chatBox.innerHTML = "<p>No chats found</p>";
        return;
    }

    result.forEach(chat => {
        const div = document.createElement("div");
        div.className = "message";
        div.innerText = chat.message;
        chatBox.appendChild(div);
    });
}