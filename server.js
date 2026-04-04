const app = require('./app');

console.log("Server file started"); // 👈 ADD THIS

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});