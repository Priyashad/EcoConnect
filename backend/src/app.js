const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const wasteReportRoutes = require('./routes/wasteReportRoutes');

const app = express();

app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/waste', wasteReportRoutes);

app.get('/', (req, res) => {
  res.send('EcoConnect API running');
});
app.use("/uploads", express.static("uploads"));

module.exports = app;
