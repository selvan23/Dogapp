class SessionManager {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
  }

  getToken() {
    return this.token;
  }

  clear() {
    this.token = null;
  }
}

export const sessionManager = new SessionManager();
