// SQLite数据库初始化模块（基于sql.js，纯JS实现无需C++编译）
const initSqlJs = require('sql.js')
const fs = require('fs')
const path = require('path')

// 数据库文件路径
const DB_PATH = path.join(__dirname, 'data.db')

let db = null // 数据库实例

// 初始化数据库（异步，应用启动时调用一次）
async function initDB() {
  const SQL = await initSqlJs()

  // 如果已有数据库文件则加载，否则创建新的
  if (fs.existsSync(DB_PATH)) {
    const buffer = fs.readFileSync(DB_PATH)
    db = new SQL.Database(buffer)
  } else {
    db = new SQL.Database()
  }

  // 启用外键约束
  db.run('PRAGMA foreign_keys = ON')

  // 初始化表结构
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      account TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)
  db.run(`
    CREATE TABLE IF NOT EXISTS houses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      price INTEGER NOT NULL,
      area INTEGER NOT NULL,
      room_type TEXT NOT NULL,
      lat REAL NOT NULL,
      lng REAL NOT NULL,
      district TEXT NOT NULL,
      img TEXT NOT NULL,
      description TEXT,
      likes INTEGER DEFAULT 0,
      favorites INTEGER DEFAULT 0
    )
  `)
  db.run(`
    CREATE TABLE IF NOT EXISTS user_likes (
      user_id INTEGER NOT NULL,
      house_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id, house_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (house_id) REFERENCES houses(id) ON DELETE CASCADE
    )
  `)
  db.run(`
    CREATE TABLE IF NOT EXISTS user_favorites (
      user_id INTEGER NOT NULL,
      house_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id, house_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (house_id) REFERENCES houses(id) ON DELETE CASCADE
    )
  `)

  // 持久化到文件
  saveDB()
  return db
}

// 将数据库持久化到文件
function saveDB() {
  if (db) {
    const data = db.export()
    const buffer = Buffer.from(data)
    fs.writeFileSync(DB_PATH, buffer)
  }
}

// 获取数据库实例（同步，initDB之后可用）
function getDB() {
  if (!db) throw new Error('数据库未初始化，请先调用 initDB()')
  return db
}

// 便捷方法：执行查询返回所有行（模拟better-sqlite3的.all()）
function queryAll(sql, params = []) {
  const stmt = db.prepare(sql)
  stmt.bind(params)
  const rows = []
  while (stmt.step()) {
    rows.push(stmt.getAsObject())
  }
  stmt.free()
  return rows
}

// 便捷方法：执行查询返回第一行（模拟better-sqlite3的.get()）
function queryGet(sql, params = []) {
  const rows = queryAll(sql, params)
  return rows.length > 0 ? rows[0] : null
}

// 便捷方法：执行写操作并持久化（模拟better-sqlite3的.run()）
function queryRun(sql, params = []) {
  db.run(sql, params)
  saveDB() // 每次写操作后持久化
  return { lastInsertRowid: queryGet('SELECT last_insert_rowid() as id').id }
}

module.exports = { initDB, getDB, saveDB, queryAll, queryGet, queryRun }
