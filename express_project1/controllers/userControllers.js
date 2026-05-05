const User = require('../models/User');

exports.createUser = (req, res) => {
    const user = new User("burhan", "12345");
    res.json({
        username: user.getUsername(),
        passwordStatus: user.cekPassword(),
        savedMessage: user.simpan()
    });
}