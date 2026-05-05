class User {
    username
    #password
    constructor(username, password) {
        this.username = username;
        this.#password = password;
    }
    getUsername() {
        return this.username;
    }
    cekPassword() {
        return "password tersimpan secara aman"
    }
    hashPassword() {
        return "user123###"
    }
    simpan() {
        return `User ${this.username} disimpan password ${this.hashPassword()}`;
    }
}
module.exports = User;