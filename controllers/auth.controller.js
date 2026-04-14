const db = require("../config/db");

exports.login = (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length > 0) {
        res.json({
          success: true,
          user: {
            id: result[0].id,
            username: result[0].username,
            role: result[0].role,
          },
        });
      } else {
        res.json({ success: false, message: "Username atau password salah" });
      }
    },
  );
};
