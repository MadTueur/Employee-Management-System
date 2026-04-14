const db = require("../config/db");

exports.getSummary = (req, res) => {
  db.query(
    `SELECT 
      COUNT(*) as total,
      SUM(is_active='Active') as aktif,
      SUM(jenis_kelamin='Laki-Laki') as laki,
      SUM(jenis_kelamin='Perempuan') as perempuan,
      SUM(status_karyawan='Permanen') as permanen,
      SUM(status_karyawan='Kontrak') as kontrak
    FROM Karyawan`,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    },
  );
};

exports.getLaporan = (req, res) => {
  db.query(
    `SELECT 
      k.id_karyawan as NO,
      k.NIP,
      k.nama,
      k.jenis_kelamin,
      j.nama_jabatan as Jabatan,
      r.tgl_aktif as Tanggal_Aktif_Jabatan,
      k.tgl_masuk as Tanggal_Masuk,
      k.status_karyawan,
      k.is_active
    FROM Karyawan k
    JOIN Riwayat_Jabatan r ON k.id_karyawan = r.id_karyawan
    JOIN Jabatan j ON r.id_jabatan = j.id_jabatan
    WHERE r.tgl_selesai IS NULL`,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    },
  );
};
