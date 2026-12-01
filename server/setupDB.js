const mysql = require('mysql');

const db = mysql.createConnection({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '',
  database: 'client'
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to db: ' + err.stack);
    return;
  }
  console.log('Connected to database as id ' + db.threadId);

  // 1. Create client_details table
  const createClientDetailsTable = `
    CREATE TABLE IF NOT EXISTS client_details (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nom VARCHAR(255) NOT NULL,
      prenom VARCHAR(255) NOT NULL,
      age INT,
      sexe VARCHAR(50)
    )
  `;

  db.query(createClientDetailsTable, (err, result) => {
    if (err) throw err;
    console.log('client_details table created or already exists.');

    // 2. Create login table
    const createLoginTable = `
      CREATE TABLE IF NOT EXISTS login (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL
      )
    `;
    
    db.query(createLoginTable, (err, result) => {
      if (err) throw err;
      console.log('login table created or already exists.');
      
      // 3. Insert test user
      const insertUser = "INSERT INTO login (username, password) SELECT 'shaima', '123456' WHERE NOT EXISTS (SELECT 1 FROM login WHERE username = 'shaima')";
      db.query(insertUser, (err, result) => {
        if (err) throw err;
        console.log('Test user (shaima/123456) inserted or already exists.');
        
        db.end();
      });
    });
  });
});
