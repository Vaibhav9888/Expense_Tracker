"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.initializeDatabase = initializeDatabase;
exports.mapExpenseRow = mapExpenseRow;
exports.pool = void 0;

var _dotenv = _interopRequireDefault(require("dotenv"));

var _pg = _interopRequireDefault(require("pg"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(source, true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(source).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

_dotenv["default"].config();

var Pool = _pg["default"].Pool;
var hasConnectionString = Boolean(process.env.DATABASE_URL);
var hasDiscreteConfig = Boolean(process.env.PGHOST) && Boolean(process.env.PGDATABASE) && Boolean(process.env.PGUSER);
var connectionConfig = hasConnectionString ? {
  connectionString: process.env.DATABASE_URL
} : hasDiscreteConfig ? {
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT) || 5432,
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD || undefined
} : {};
var pool = new Pool(_objectSpread({}, connectionConfig, {
  ssl: process.env.NODE_ENV === 'production' && (hasConnectionString || hasDiscreteConfig) ? {
    rejectUnauthorized: false
  } : false
}));
exports.pool = pool;

function initializeDatabase() {
  return regeneratorRuntime.async(function initializeDatabase$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.next = 2;
          return regeneratorRuntime.awrap(pool.query("\n    CREATE TABLE IF NOT EXISTS expense_entries (\n      id SERIAL PRIMARY KEY,\n      title VARCHAR(120) NOT NULL,\n      amount NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),\n      category VARCHAR(60) NOT NULL,\n      expense_date DATE NOT NULL,\n      notes TEXT DEFAULT '',\n      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP\n    );\n  "));

        case 2:
          _context.next = 4;
          return regeneratorRuntime.awrap(pool.query("\n    CREATE INDEX IF NOT EXISTS idx_expense_entries_expense_date\n      ON expense_entries (expense_date DESC);\n  "));

        case 4:
          _context.next = 6;
          return regeneratorRuntime.awrap(pool.query("\n    CREATE INDEX IF NOT EXISTS idx_expense_entries_category\n      ON expense_entries (category);\n  "));

        case 6:
        case "end":
          return _context.stop();
      }
    }
  });
}

function mapExpenseRow(row) {
  return _objectSpread({}, row, {
    amount: Number(row.amount)
  });
}
//# sourceMappingURL=db.dev.js.map
