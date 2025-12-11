"use strict";

var _express = _interopRequireWildcard(require("express"));
var _bodyParser = _interopRequireDefault(require("body-parser"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// * TODO
// * create TODO
// * update todo by Id
// * delete todo by Id
// * get todo by Id

// * id 
// * status = completed , in-ProgressEvent, canceled
// * name

var app = (0, _express["default"])();
app.use(_bodyParser["default"].json());
app.use(_bodyParser["default"].urlencoded({
  extended: true
}));
var todoList = [];
app.post('/todos', function (request, response) {
  // console.log('body data',request.body);
  todoList.push(request.body);
  response.send('Post todo');
});
app.put('/todos/:id', function (request, response) {
  var totoIndex = todoList.findIndex(function (todo) {
    return todo.id === request.params.id;
  });
  if (totoIndex === -1) {
    response.status(404).send('Todo not found');
    return;
  }
  todoList[totoIndex] = request.body;
  response.send(todoList[totoIndex]);
});
app.patch('/todos/:id', function (request, response) {
  var totoIndex = todoList.findIndex(function (todo) {
    return todo.id === request.params.id;
  });
  if (totoIndex === -1) {
    response.status(404).send('Todo not found');
    return;
  }
  todoList[totoIndex] = _objectSpread(_objectSpread({}, todoList[totoIndex]), request.body);
  response.send(todoList[totoIndex]);
});
app.get('/todos', function (request, response) {
  response.send(todoList);
});
app["delete"]('/todos/:id', function (request, response) {
  var totoIndex = todoList.findIndex(function (todo) {
    return todo.id === request.params.id;
  });
  if (totoIndex == -1) {
    response.status(404).send("Todo not found");
    return;
  }
  todoList.splice(totoIndex, 1);
  response.send(request.params.id);
});

//--- about port

app.listen(3000, function () {
  console.log('http://localhost:3000');
});