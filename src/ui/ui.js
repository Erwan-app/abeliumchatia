// src/ui/ui.js
import { createElement } from "./dom.js";

export default class ChatUI {
  constructor() {
    this.root = null;
    this.messagesEl = null;
    this.inputEl = null;
    this.sendBtn = null;
  }

  mount() {
    if (this.root) return; // déjà monté

    // Conteneur principal
    this.root = createElement("div", "chatbot-container");

    // Style provisoire (plus tard : on déplacera dans un CSS)
    Object.assign(this.root.style, {
      position: "fixed",
      bottom: "20px",
      right: "20px",
      width: "320px",
      height: "420px",
      background: "white",
      border: "1px solid #ddd",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      fontFamily: "sans-serif",
      zIndex: "99999"
    });

    // Zone des messages
    this.messagesEl = createElement("div", "chatbot-messages");
    Object.assign(this.messagesEl.style, {
      flex: "1",
      padding: "12px",
      overflowY: "auto"
    });

    // Barre d’input
    const inputWrapper = createElement("div", "chatbot-input-wrapper");
    Object.assign(inputWrapper.style, {
      borderTop: "1px solid #eee",
      padding: "8px",
      display: "flex",
      gap: "8px"
    });

    this.inputEl = createElement("input", "chatbot-input");
    this.inputEl.placeholder = "Écrire un message...";
    Object.assign(this.inputEl.style, {
      flex: "1",
      padding: "8px",
      border: "1px solid #ccc",
      borderRadius: "8px"
    });

    this.sendBtn = createElement("button", "chatbot-send-btn", "Envoyer");
    Object.assign(this.sendBtn.style, {
      padding: "8px 12px",
      borderRadius: "8px",
      cursor: "pointer"
    });

    // Assemblage
    inputWrapper.appendChild(this.inputEl);
    inputWrapper.appendChild(this.sendBtn);

    this.root.appendChild(this.messagesEl);
    this.root.appendChild(inputWrapper);

    // Ajout au DOM
    document.body.appendChild(this.root);

    console.log("[ChatUI] monté !");
  }

  // Méthode pour écouter l’évènement "envoyer"
  onSend(callback) {
    // Clique sur bouton
    this.sendBtn.addEventListener("click", () => {
      const text = this.inputEl.value.trim();
      if (!text) return;

      this.inputEl.value = "";
      callback(text);  // On transmet le message à la logique centrale
    });

    // Touche Enter dans l'input
    this.inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        this.sendBtn.click();
      }
    });
  }

  // Ajouter un message dans la zone de chat
  addMessage(role, text) {
    const bubble = createElement("div", `msg msg-${role}`, text);

    Object.assign(bubble.style, {
      margin: "8px 0",
      padding: "8px 12px",
      borderRadius: "8px",
      maxWidth: "80%"
    });

    if (role === "user") {
      Object.assign(bubble.style, {
        background: "#DCF8C6",
        marginLeft: "auto"
      });
    } else {
      Object.assign(bubble.style, {
        background: "#eee",
        marginRight: "auto"
      });
    }

    this.messagesEl.appendChild(bubble);
    this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
  }
}
