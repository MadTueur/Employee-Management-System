const db = require("../config/db");

exports.getAll = (req, res) => {
  db.query("SELECT * FROM Jabatan", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.create = (req, res) => {
  const { nama_jabatan, deskripsi } = req.body;

  db.query(
    "INSERT INTO Jabatan (nama_jabatan, deskripsi) VALUES (?, ?)",
    [nama_jabatan, deskripsi],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Jabatan ditambahkan!" });
    },
  );
};

exports.update = (req, res) => {
  const { nama_jabatan, deskripsi } = req.body;

  db.query(
    "UPDATE Jabatan SET nama_jabatan=?, deskripsi=? WHERE id_jabatan=?",
    [nama_jabatan, deskripsi, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Jabatan diupdate!" });
    },
  );
};

exports.remove = (req, res) => {
  db.query("DELETE FROM Jabatan WHERE id_jabatan=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Jabatan dihapus!" });
  });
};
