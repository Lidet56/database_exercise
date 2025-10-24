// === ===  Question 1 === ===
// >---> >---> connecting to database <---< <---<
import mysql from "mysql2";

export function connectDB() {
  const connection = mysql.createConnection({
    host: "localhost",
    user: "myDBuser",
    password: "myDBuserpassword",
    database: "myDB",
  });

  connection.connect((err) => {
    if (err) return console.log(err.message);
    console.log("Database successfully connected");
  });
  return connection;
}
