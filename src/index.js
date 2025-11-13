// src/index.js

import Chatbot from "./core/chatbot.js";
import { mergeConfig } from "./utils/config.js";
import ChatUI from "./ui/ui.js";

export default class ChatbotModule {
  constructor(options = {}) {
    // Fusion des options avec la config par défaut
    this.config = mergeConfig(options);

    // Instance du cœur du chatbot
    this.chatbot = new Chatbot(this.config);

    // Instance de l'interface utilisateur
    this.ui = new ChatUI();
  }

  start() {
    // Initialisation du chatbot
    this.chatbot.init();

    // Montage de l'UI
    this.ui.mount();

    // Écoute du bouton "Envoyer"
    this.ui.onSend((text) => {
      // Ajoute le message dans l'historique du chatbot
      this.chatbot.addMessage("user", text);

      // Affiche le message dans la UI
      this.ui.addMessage("user", text);

      // Plus tard : on appellera l'IA ici
      // this.askAI(text);
    });

    console.log("[ChatbotModule] démarré !");
  }
}
