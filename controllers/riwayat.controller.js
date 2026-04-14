const db = require("../config/db");

exports.getByKaryawan = (req, res) => {
  const id = req.params.id_karyawan;

  db.query(
    `SELECT r.*, j.nama_jabatan 
     FROM Riwayat_Jabatan r
     JOIN Jabatan j ON r.id_jabatan = j.id_jabatan
     WHERE r.id_karyawan = ?
     ORDER BY r.tgl_aktif ASC`,
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    },
  );
};

exports.create = (req, res) => {
  const { id_karyawan, id_jabatan, tgl_aktif, tgl_selesai } = req.body;

  db.query(
    "INSERT INTO Riwayat_Jabatan (id_karyawan, id_jabatan, tgl_aktif, tgl_selesai) VALUES (?,?,?,?)",
    [id_karyawan, id_jabatan, tgl_aktif, tgl_selesai],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Riwayat jabatan ditambahkan!" });
    },
  );
};
