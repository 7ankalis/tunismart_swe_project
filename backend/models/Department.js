// Department model for MySQL interactions
const departmentMapping = {
  'éclairage public': 'Service Électricité',
  'feux de circulation': 'Service Trafic',
  'qualité de l\'air': 'Service Environnement',
  'voirie': 'Service Voirie',
};

/**
 * Find the department responsible for a given incident type
 * @param {string} incidentType - The type of incident
 * @returns {string|null} - The department name or null if not found
 */
const findDepartmentByType = (incidentType) => {
  return departmentMapping[incidentType] || null;
};

/**
 * Initialize departments table in MySQL (helper function)
 * In a real application, this would run migrations to ensure the table exists
 * @param {pool} mysqlPool - MySQL connection pool
 */
const initializeDepartmentsTable = async (mysqlPool) => {
  try {
    const connection = await mysqlPool.getConnection();
    
    // Create departments table if it doesn't exist
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS departments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        type VARCHAR(255) NOT NULL UNIQUE,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    await connection.execute(createTableQuery);
    
    // Insert default departments if they don't exist
    const rowsToInsert = [
      ['Service Électricité', 'éclairage public'],
      ['Service Trafic', 'feux de circulation'],
      ['Service Environnement', "qualité de l'air"],
      ['Service Voirie', 'voirie'],
    ];

    for (const [name, type] of rowsToInsert) {
      await connection.execute(
        'INSERT IGNORE INTO departments (name, type) VALUES (?, ?)',
        [name, type]
      );
    }
    connection.release();
    
    console.log('Departments table initialized successfully');
  } catch (error) {
    console.error('Error initializing departments table:', error);
  }
};

module.exports = {
  findDepartmentByType,
  initializeDepartmentsTable,
};
