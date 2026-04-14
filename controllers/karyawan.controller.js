const db = require("../config/db");

exports.getAll = (req, res) => {
  db.query("SELECT * FROM Karyawan", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.create = (req, res) => {
  let {
    NIP,
    nama,
    jenis_kelamin,
    status_karyawan,
    tgl_masuk,
    is_active,
    jabatan,
    tgl_aktif,
  } = req.body;

  jenis_kelamin = (jenis_kelamin || "").trim();
  status_karyawan = (status_karyawan || "").trim();
  is_active = (is_active || "Active").trim();
  jabatan = (jabatan || "").trim();

  if (jenis_kelamin.toLowerCase().includes("laki")) jenis_kelamin = "Laki-Laki";
  if (jenis_kelamin.toLowerCase() === "perempuan") jenis_kelamin = "Perempuan";
  if (status_karyawan.toLowerCase() === "permanen")
    status_karyawan = "Permanen";
  if (status_karyawan.toLowerCase() === "kontrak") status_karyawan = "Kontrak";
  if (is_active.toLowerCase() === "active") is_active = "Active";
  if (is_active.toLowerCase() === "inactive") is_active = "Inactive";

  if (
    !NIP ||
    !nama ||
    !jenis_kelamin ||
    !status_karyawan ||
    !tgl_masuk ||
    !jabatan ||
    !tgl_aktif
  ) {
    return res.status(400).json({ message: "Semua field wajib diisi" });
  }

  db.query(
    "INSERT INTO Karyawan (NIP, nama, jenis_kelamin, status_karyawan, tgl_masuk, is_active) VALUES (?,?,?,?,?,?)",
    [NIP, nama, jenis_kelamin, status_karyawan, tgl_masuk, is_active],
    (err, result) => {
      if (err) return res.status(500).json({ message: err.sqlMessage });

      const id_karyawan = result.insertId;

      db.query(
        "SELECT * FROM Jabatan WHERE nama_jabatan=?",
        [jabatan],
        (err2, result2) => {
          if (err2) return res.status(500).json({ message: err2.sqlMessage });

          const insertRiwayat = (id_jabatan) => {
            db.query(
              "INSERT INTO Riwayat_Jabatan (id_karyawan, id_jabatan, tgl_aktif, tgl_selesai) VALUES (?,?,?,NULL)",
              [id_karyawan, id_jabatan, tgl_aktif],
              (err3) => {
                if (err3)
                  return res.status(500).json({ message: err3.sqlMessage });
                res.json({
                  message: "Karyawan berhasil ditambahkan!",
                  id_karyawan,
                });
              },
            );
          };

          if (result2.length > 0) {
            insertRiwayat(result2[0].id_jabatan);
          } else {
            db.query(
              "INSERT INTO Jabatan (nama_jabatan, deskripsi) VALUES (?, ?)",
              [jabatan, "-"],
              (err4, result4) => {
                if (err4)
                  return res.status(500).json({ message: err4.sqlMessage });
                insertRiwayat(result4.insertId);
              },
            );
          }
        },
      );
    },
  );
};

exports.update = (req, res) => {
  const { NIP, nama, jenis_kelamin, status_karyawan, tgl_masuk, is_active } =
    req.body;

  db.query(
    "UPDATE Karyawan SET NIP=?, nama=?, jenis_kelamin=?, status_karyawan=?, tgl_masuk=?, is_active=? WHERE id_karyawan=?",
    [
      NIP,
      nama,
      jenis_kelamin,
      status_karyawan,
      tgl_masuk,
      is_active,
      req.params.id,
    ],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Karyawan diupdate!" });
    },
  );
};

exports.remove = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM Riwayat_Jabatan WHERE id_karyawan=?", [id], (err) => {
    if (err) return res.status(500).json(err);

    db.query("DELETE FROM Karyawan WHERE id_karyawan=?", [id], (err2) => {
      if (err2) return res.status(500).json(err2);
      res.json({ message: "Karyawan dihapus!" });
    });
  });
};
