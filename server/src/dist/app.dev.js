"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _cors = _interopRequireDefault(require("cors"));

var _express = _interopRequireDefault(require("express"));

var _expenses = _interopRequireDefault(require("./routes/expenses.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var app = (0, _express["default"])();
app.use((0, _cors["default"])());
app.use(_express["default"].json());
app.get('/api/health', function (_req, res) {
  res.json({
    status: 'ok'
  });
});
app.use('/api/expenses', _expenses["default"]);
app.use(function (error, _req, res, _next) {
  console.error(error);
  res.status(500).json({
    message: 'Something went wrong on the server.'
  });
});
var _default = app;
exports["default"] = _default;
//# sourceMappingURL=app.dev.js.map
