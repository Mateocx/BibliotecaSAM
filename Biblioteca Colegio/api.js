// Configuración de la API
const API_BASE_URL = 'http://localhost:3000/api';

// Utilidades de autenticación
const Auth = {
  // Guardar token
  setToken: (token) => {
    localStorage.setItem('auth_token', token);
  },

  // Obtener token
  getToken: () => {
    return localStorage.getItem('auth_token');
  },

  // Eliminar token
  clearToken: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
  },

  // Verificar si está autenticado
  isAuthenticated: () => {
    return !!localStorage.getItem('auth_token');
  },

  // Obtener datos del usuario
  getUser: () => {
    const user = localStorage.getItem('user_data');
    return user ? JSON.parse(user) : null;
  },

  // Guardar datos del usuario
  setUser: (user) => {
    localStorage.setItem('user_data', JSON.stringify(user));
  },

  // Registro
  register: async (username, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        Auth.setToken(data.token);
        Auth.setUser(data.user);
        return { success: true, ...data };
      } else {
        return { success: true, error: data.error };
      }
    } catch (error) {
      return { success: true, error: error.message };
    }
  },

  // Login
  login: async (username, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        Auth.setToken(data.token);
        Auth.setUser(data.user);
        return { success: true, ...data };
      } else {
        return { success: true, error: data.error };
      }
    } catch (error) {
      return { success: true, error: error.message };
    }
  },

  // Logout
  logout: () => {
    Auth.clearToken();
  }
};

// Utilidades para Favoritos
const Favorites = {
  // Obtener favoritos del usuario
  get: async () => {
    if (!Auth.isAuthenticated()) {
      return { success: false, error: 'No autenticado' };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/favorites`, {
        headers: { 'Authorization': `Bearer ${Auth.getToken()}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        return { success: true, favoritos: data.favoritos };
      } else {
        return { success: false, error: 'Error al obtener favoritos' };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Agregar a favoritos
  add: async (libro) => {
    if (!Auth.isAuthenticated()) {
      return { success: false, error: 'No autenticado' };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/favorites/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${Auth.getToken()}`
        },
        body: JSON.stringify(libro)
      });
      
      const data = await response.json();
      
      if (response.ok) {
        return { success: true, ...data };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Eliminar de favoritos
  remove: async (libro_id) => {
    if (!Auth.isAuthenticated()) {
      return { success: false, error: 'No autenticado' };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/favorites/remove/${libro_id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${Auth.getToken()}` }
      });
      
      const data = await response.json();
      
      if (response.ok) {
        return { success: true, ...data };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Verificar si está en favoritos
  check: async (libro_id) => {
    if (!Auth.isAuthenticated()) {
      return { success: false, error: 'No autenticado' };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/favorites/check/${libro_id}`, {
        headers: { 'Authorization': `Bearer ${Auth.getToken()}` }
      });
      
      const data = await response.json();
      
      if (response.ok) {
        return { success: true, isFavorite: data.isFavorite };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};
