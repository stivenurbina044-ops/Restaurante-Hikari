// Autenticación educativa. Para producción se recomienda Firebase Authentication.
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin";
const SESSION_KEY = "hikari_admin_session";

export function isLogged() {
    return sessionStorage.getItem(SESSION_KEY) === "true";
}

export function login(usuario, contrasena) {
    const ok = usuario === ADMIN_USER && contrasena === ADMIN_PASS;
    if (ok) sessionStorage.setItem(SESSION_KEY, "true");
    return ok;
}

export function logout() {
    sessionStorage.removeItem(SESSION_KEY);
}

export function requireAuth() {
    if (!isLogged()) {
        window.location.href = "login.html";
        return false;
    }
    return true;
}
