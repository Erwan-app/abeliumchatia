
export default class Chatbot {
  constructor(options = {}) {
    this.options = options;
    this.history = []; 
  }

  init() {
    console.log("[Chatbot] Initialisation avec options :", this.options);
   
  }

  addMessage(role, content) {
    this.history.push({ role, content, timestamp: new Date().toISOString() });
  }

  getHistory() {
    return this.history;
  }
}
