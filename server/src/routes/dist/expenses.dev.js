"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _express = require("express");

var _db = require("../db.js");

var router = (0, _express.Router)();
router.get('/', function _callee(_req, res, next) {
  var _ref, rows;

  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(_db.pool.query("SELECT id, title, amount, category, expense_date, notes, created_at\n       FROM expense_entries\n       ORDER BY expense_date DESC, id DESC"));

        case 3:
          _ref = _context.sent;
          rows = _ref.rows;
          res.json(rows.map(_db.mapExpenseRow));
          _context.next = 11;
          break;

        case 8:
          _context.prev = 8;
          _context.t0 = _context["catch"](0);
          next(_context.t0);

        case 11:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 8]]);
});
router.get('/summary', function _callee2(_req, res, next) {
  var _ref2, rows;

  return regeneratorRuntime.async(function _callee2$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 3;
          return regeneratorRuntime.awrap(_db.pool.query("SELECT COUNT(*)::int AS total_entries, COALESCE(SUM(amount), 0)::float AS total_spent\n       FROM expense_entries"));

        case 3:
          _ref2 = _context2.sent;
          rows = _ref2.rows;
          res.json(rows[0]);
          _context2.next = 11;
          break;

        case 8:
          _context2.prev = 8;
          _context2.t0 = _context2["catch"](0);
          next(_context2.t0);

        case 11:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[0, 8]]);
});
router.post('/', function _callee3(req, res, next) {
  var _req$body, title, amount, category, expenseDate, _req$body$notes, notes, numericAmount, _ref3, rows;

  return regeneratorRuntime.async(function _callee3$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _req$body = req.body, title = _req$body.title, amount = _req$body.amount, category = _req$body.category, expenseDate = _req$body.expenseDate, _req$body$notes = _req$body.notes, notes = _req$body$notes === void 0 ? '' : _req$body$notes;

          if (!(!title || !category || !expenseDate)) {
            _context3.next = 4;
            break;
          }

          return _context3.abrupt("return", res.status(400).json({
            message: 'Title, category, and date are required.'
          }));

        case 4:
          numericAmount = Number(amount);

          if (!(Number.isNaN(numericAmount) || numericAmount <= 0)) {
            _context3.next = 7;
            break;
          }

          return _context3.abrupt("return", res.status(400).json({
            message: 'Amount must be a number greater than 0.'
          }));

        case 7:
          _context3.next = 9;
          return regeneratorRuntime.awrap(_db.pool.query("INSERT INTO expense_entries (title, amount, category, expense_date, notes)\n       VALUES ($1, $2, $3, $4, $5)\n       RETURNING id, title, amount, category, expense_date, notes, created_at", [title.trim(), numericAmount, category.trim(), expenseDate, notes.trim()]));

        case 9:
          _ref3 = _context3.sent;
          rows = _ref3.rows;
          res.status(201).json((0, _db.mapExpenseRow)(rows[0]));
          _context3.next = 17;
          break;

        case 14:
          _context3.prev = 14;
          _context3.t0 = _context3["catch"](0);
          next(_context3.t0);

        case 17:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 14]]);
});
router["delete"]('/:id', function _callee4(req, res, next) {
  var expenseId, _ref4, rowCount;

  return regeneratorRuntime.async(function _callee4$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          expenseId = Number(req.params.id);

          if (Number.isInteger(expenseId)) {
            _context4.next = 4;
            break;
          }

          return _context4.abrupt("return", res.status(400).json({
            message: 'Expense id must be a valid number.'
          }));

        case 4:
          _context4.next = 6;
          return regeneratorRuntime.awrap(_db.pool.query('DELETE FROM expense_entries WHERE id = $1', [expenseId]));

        case 6:
          _ref4 = _context4.sent;
          rowCount = _ref4.rowCount;

          if (rowCount) {
            _context4.next = 10;
            break;
          }

          return _context4.abrupt("return", res.status(404).json({
            message: 'Expense not found.'
          }));

        case 10:
          return _context4.abrupt("return", res.status(204).send());

        case 13:
          _context4.prev = 13;
          _context4.t0 = _context4["catch"](0);
          next(_context4.t0);

        case 16:
        case "end":
          return _context4.stop();
      }
    }
  }, null, null, [[0, 13]]);
});
var _default = router;
exports["default"] = _default;
//# sourceMappingURL=expenses.dev.js.map
