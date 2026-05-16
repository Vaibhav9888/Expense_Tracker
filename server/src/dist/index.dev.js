"use strict";

var _dotenv = _interopRequireDefault(require("dotenv"));

var _app = _interopRequireDefault(require("./app.js"));

var _db = require("./db.js");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

_dotenv["default"].config();

var port = Number(process.env.PORT) || 4000;
(0, _db.initializeDatabase)().then(function () {
  _app["default"].listen(port, function () {
    console.log("Server running on http://localhost:".concat(port));
  });
})["catch"](function (error) {
  console.error('Failed to initialize database connection.', error);
  process.exit(1);
});
//# sourceMappingURL=index.dev.js.map
