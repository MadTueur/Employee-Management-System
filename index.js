const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/karyawan", require("./routes/karyawan"));
app.use("/jabatan", require("./routes/jabatan"));
app.use("/riwayat", require("./routes/riwayat"));
app.use("/dashboard", require("./routes/dashboard"));
app.use("/auth", require("./routes/auth"));

app.listen(3000, () => {
  console.log("Server berjalan di port 3000");
});
