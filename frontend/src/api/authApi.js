// Fake authentication API for demo purposes
const authApi = {
  login: async (email, password) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const token = 'fake-jwt-token-' + Date.now();
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify({ email, role: 'admin' }));
        resolve({ token, email, role: 'admin' });
      }, 500);
    });
  },

  register: async (email, password, name) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const token = 'fake-jwt-token-' + Date.now();
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify({ email, name, role: 'user' }));
        resolve({ token, email, name, role: 'user' });
      }, 500);
    });
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};

export default authApi;
