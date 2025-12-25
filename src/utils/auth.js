export const generateFakeJWT = (user) => {
  return btoa(
    JSON.stringify({
      id: user.id,
      email: user.email,
      exp: Date.now() + 60 * 60 * 1000, // 1 hour
    })
  );
};

export const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  if (!token) return false;

  try {
    const decoded = JSON.parse(atob(token));
    return decoded.exp > Date.now();
  } catch {
    return false;
  }
};

export const logout = () => {
  localStorage.removeItem('token');
};
