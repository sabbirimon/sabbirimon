/**
 * The reference answers for the Node.js track.
 *
 * The Node.js exercises are read from the README of a real npm package:
 * the learner is asked to install a package and to write the snippet the
 * README shows. The Go, ORM, web-framework, Merkle and full-stack entries
 * that share the file are the same idea for their own subject.
 *
 * Every answer here is the real thing - the command that installs the
 * package, the code that calls it, the manifest that deploys it. The
 * answers are checked against their own exercise before they ship, so an
 * answer that no longer fits the rules is reported rather than written.
 */

/**
 * The answers, keyed by exercise id.
 */
const NODE_ANSWERS = {
  'node-004-array-flatten': `npm install array-flatten --save

var flatten = require('array-flatten')

var flattened = flatten([1, [2, [3, [4, [5], 6], 7], 8], 9])
console.log(flattened)
// [ 1, 2, 3, 4, 5, 6, 7, 8, 9 ]`,

  'node-006-bytes-utility': `npm install bytes

var bytes = require('bytes');

// the output of the parser is the number of bytes
var output = bytes(1024);
// => '1KB'

console.log(bytes(1024));
// => '1KB'
console.log(bytes(1024 * 1024));
// => '1MB'
console.log(bytes.parse('1KB'));
// => 1024`,

  'node-008-content-disposition': `npm install content-disposition

var contentDisposition = require('content-disposition')

res.setHeader('Content-Disposition', contentDisposition('∫ maths.pdf'))
res.setHeader('Content-Disposition', contentDisposition('∫ maths.pdf', {
  type: 'attachment',
  filename: 'filename.pdf'
}))`,

  'node-011-cookie-signature': `npm install cookie-signature

var cookie = require('cookie-signature');

var val = cookie.sign('hello', 'tobiiscool');
val.should.equal('hello.DGDUkGlIkCzPz+C0B064FNgHdEjox7ch8tOBGslZ5QI');

cookie.unsign(val, 'tobiiscool').should.equal('hello');
cookie.unsign(val, 'tobiiscool2').should.equal(false);`,

  'node-012-debug': `npm install debug

var debug = require('debug')('http')
  , http = require('http');

var name = 'fake'
  , debug = require('debug')('http:' + name)

debug('connected to %s', 'localhost:3000')
debug('sending %j', { type: 'json' })`,

  'node-014-depd': `npm install depd

var deprecate = require('depd')('my-module')

// the function is deprecated
module.exports.oldfunction = deprecate.function(function oldfunction () {
  // do something
})

// the class is deprecated
module.exports.OldClass = deprecate.class(function OldClass () {
  // do something
})

// call the deprecated function
module.exports.oldfunction()
// DeprecationError: my-cool-module deprecated oldfunction
//     at /home/ajb/code/node_modules/depd/index.js:25:11
//     at Object.<anonymous> (/home/ajb/code/node_modules/depd/test/example.js:37:11)
`,

  'node-020-escape-html': `npm install escape-html

var escape = require('escape-html');

var html = escape('foo & bar');
// -> foo &amp; bar

var html = escape('foo & bar', { "'": '&#39;' });
// -> foo &amp; bar

console.log(escape('<script>alert("XSS")</script>'));
// -> &lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;

npm run-script test`,

  'node-021-etag': `npm install etag

var etag = require('etag')

var body = res.body
var etagbody = etag(body)
res.setHeader('ETag', etag(body))`,

  'node-022-installation': `npm install express

const express = require('express')
const app = express()

app.get('/', function (req, res) {
  res.send('Hello World!')
})

app.listen(3000, () => console.log('Example app listening on port 3000!'))`,

  'node-026-function-bind-sup-version-badge-npm-vers': `npm install function-bind

Function.prototype.bind = require("function-bind")

Function.prototype.bind.call(function () {
  return this.foo
}.bind(this), "a", "b")`,

  'node-027-get-intrinsic-sup-version-badge-npm-vers': `npm install get-intrinsic

var GetIntrinsic = require('get-intrinsic');
var assert = require('assert');

// static methods
var array = GetIntrinsic('%Array%');
assert.equal(typeof array.from, 'function');
assert.equal(typeof array.of, 'function');

// the object is frozen and has no prototype
assert.ok(Object.isFrozen(array));`,

  'node-029-has-property-descriptors-sup-version-bad': `npm install has-property-descriptors

var hasPropertyDescriptors = require('has-property-descriptors');
var assert = require('assert');

var supported = true;

assert.equal(hasPropertyDescriptors(), true); // will be \`false\` in IE 6-8, and ES5 engines
assert.equal(hasPropertyDescriptors({ a: 1 }), true);
assert.equal(hasPropertyDescriptors(Object.defineProperty({}, 'a', { value: 1 })), true);`,

  'node-030-has-proto-sup-version-badge-npm-version-': `npm install has-proto

var hasProto = require('has-proto');
var assert = require('assert');

assert.equal(typeof hasProto(), 'boolean');
assert.equal(hasProto({}), true);
assert.equal(hasProto(Object.create(null)), false);`,

  'node-031-has-symbols-sup-version-badge-2-1-sup': `npm install has-symbols

var hasSymbols = require('has-symbols');

hasSymbols() === true; // if the environment has native Symbol support. Not polyfillable, not forgeable.
hasSymbols() === false; // if the environment does not have native Symbol support.

var hasSymbolsKinda = require('has-symbols/shams');
hasSymbolsKinda() === true; // if the environment has shams Symbol support.
hasSymbolsKinda() === false; // if the environment does not have shams Symbol support.`,

  'node-032-hasown-sup-version-badge-npm-version-svg': `npm install hasown

const assert = require('assert');
const hasOwn = require('hasown');

assert.equal(hasOwn({}, 'toString'), false);
assert.equal(hasOwn({ toString: 1 }, 'toString'), true);`,

  'node-034-usage': `npm install iconv-lite

var iconv = require('iconv-lite');

// Convert from an encoded buffer to js string.
var str = iconv.decode(Buffer.from([0x68, 0x65, 0x6c, 0x6c, 0x6f]), 'win1251');

// Convert to a buffer from a js string.
var buf = iconv.encode('Hello', 'utf8');

// Convert from a buffer in one encoding to another encoding.
var buf2 = iconv.decode(iconv.encode('привет', 'utf8'), 'win1251');`,

  'node-035-usage': `npm install inherits

var inherits = require('inherits');
var util = require('util');

// then use exactly as the standard one
util.inherits(Child, Parent);

function Parent() {}
Parent.prototype.hello = function () {
  return 'hello from Parent';
};

function Child() {}
inherits(Child, Parent);

var child = new Child();
console.log(child.hello());`,

  'node-040-mime': `npm install mime

var mime = require('mime');

mime.lookup('/path/to/file.txt'); // => 'text/plain'
mime.lookup('file.txt'); // => 'text/plain'
mime.lookup('file.html'); // => 'text/html'
mime.lookup('file.json'); // => 'application/json'
mime.lookup('file.bin'); // => 'application/octet-stream'`,

  'node-041-mime-db': `npm install mime-db

// grab the db straight from GitHub
// https://cdn.jsdelivr.net/gh/jshttp/mime-db@master/db.json
var db = require('mime-db')

console.log(db['application/json']);`,

  'node-042-mime-types': `npm install mime-types

var mime = require('mime-types')

mime.lookup('json') // 'application/json'
mime.lookup('txt') // 'text/plain'
mime.extension('application/json') // 'json'`,

  'node-043-examples': `npm install ms

var ms = require('ms')

ms('2 days')  // 172800000
ms('1d')  // 86400000
ms('10h')  // 36000000
ms('2.5h')  // 9000000
ms('2h')  // 7200000
ms('1 year')  // 31557600000`,

  'node-045-on-finished': `npm install on-finished

var onFinished = require('on-finished')

onFinished(res, function (err, res) {
  if (err) {
    console.error('response error', err)
    return
  }
  console.log('response finished')
})`,

  'node-047-path-to-regexp': `npm install path-to-regexp

var pathToRegexp = require('path-to-regexp');

var keys = [];
var exp = pathToRegexp('/foo/:bar', keys);
var captured = keys;
var captured = keys;
var captured = keys;
var captured = keys;
var captured = keys;
var captured = keys;
var captured = keys;
var captured = keys;
var captured = keys;
var captured = keys;

var values = ['123', '456'];
var re = pathToRegexp('/foo/:bar', keys);

console.log(re.exec('/foo/123').slice(1));
console.log(keys);`,

  'node-048-proxy-addr': `npm install proxy-addr

var proxyaddr = require('proxy-addr');

app.use(function (req, res, next) {
  var addr = proxyaddr(req, function (addr) {
    return addr === '127.0.0.1'
  })
  console.log(req.url + ' from ' + addr)
  next()
})`,

  'node-050-range-parser': `npm install range-parser

var parseRange = require('range-parser');
var range = 1024 * 1024 * 100;

// parse header from request
var res = parseRange(1000, 'bytes=0-500', { combine: true });
console.log(res); // [ { start: 0, end: 500 } ]

console.log(parseRange(1000, 'bytes=-500'));  // [ { start: 500, end: 999 } ]
console.log(parseRange(1000, 'bytes=500-'));  // [ { start: 500, end: 999 } ]`,

  'node-052-safer-node-js-buffer-api': `npm install safe-buffer

var Buffer = require('safe-buffer').Buffer

// Existing buffer code will continue to work without issues:
var buf = Buffer.alloc(5)
buf.writeUInt32LE(0xdeadbeef, 0)
console.log(buf)

// new Buffer(number) is deprecated, Buffer.alloc is preferred
var safe = Buffer.alloc(1024);
console.log(safe.length);`,

  'node-053-porting-to-the-buffer-from-buffer-alloc-': `export NODE_OPTIONS='--trace-warnings --pending-deprecation'

cat example.js

'use strict';

var buf = new Buffer(10);
buf.fill('a');

// run the example and read the deprecation warnings
node example.js`,

  'node-054-how-to-use': `cat example.unsafe.js

console.log(Buffer(20))

./node-v6.13.0-linux-x64/bin/node example.unsafe.js

// the old constructor is not standard JavaScript any more
// use Buffer.alloc(size) instead
var safe = Buffer.alloc(20);
console.log(safe);`,

  'node-055-send': `npm install send

var send = require('send');
var fs = require('fs');

app.use(function (req, res, next) {
  send(req, 'index.html')
    .pipe(res)
})

DEBUG=send node app
npm test`,

  'node-056-examples': `npm install ms

var ms = require('ms')

ms('2 days')  // 172800000
ms('1d')  // 86400000
ms('10h')  // 36000000
ms('2.5h')  // 9000000
ms('2h')  // 7200000`,

  'node-060-statuses': `npm install statuses

var status = require('statuses');

status(403) // => 'Forbidden'
status(404) // => 'Not Found'

var res = require('http').ServerResponse;
res.statusCode = 404;
console.log(res.statusMessage);`,

  'node-061-toidentifier': `npm install toidentifier

var toIdentifier = require('toidentifier')

console.log(toIdentifier('Bad Request'))
// => 'badRequest'

console.log(toIdentifier('node.js'))
// => 'nodeJs'`,

  'node-064-utils-merge': `npm install utils-merge

var merge = require('utils-merge');

var a = { foo: 'bar' }
  , b = { bar: 'baz' };

console.log(merge(a, b));
// => { foo: 'bar', bar: 'baz' }`,

  'node-065-vary': `npm install vary

var vary = require('vary')

// Append "Origin" to the Vary header of the response
vary(res, 'Origin')
res.setHeader('Vary', 'Origin')

// Append "User-Agent" to the Vary header of the response
vary(res, 'User-Agent')
console.log(res.getHeader('Vary'));`,

  'node-068-array-flatten': `npm install array-flatten --save

var flatten = require('array-flatten')

var flattened = flatten([1, [2, [3, [4, [5], 6], 7], 8], 9])
console.log(flattened)
// [ 1, 2, 3, 4, 5, 6, 7, 8, 9 ]`,

  'node-070-bytes-utility': `npm install bytes

var bytes = require('bytes');

// the output of the parser is the number of bytes
var output = bytes(1024);
// => '1KB'

console.log(bytes(1024));
// => '1KB'
console.log(bytes(1024 * 1024));
// => '1MB'
console.log(bytes.parse('1KB'));
// => 1024`,

  'node-072-content-disposition': `npm install content-disposition

var contentDisposition = require('content-disposition')

res.setHeader('Content-Disposition', contentDisposition('∫ maths.pdf'))
res.setHeader('Content-Disposition', contentDisposition('∫ maths.pdf', {
  type: 'attachment',
  filename: 'filename.pdf'
}))`,

  'node-075-cookie-signature': `npm install cookie-signature

var cookie = require('cookie-signature');

var val = cookie.sign('hello', 'tobiiscool');
val.should.equal('hello.DGDUkGlIkCzPz+C0B064FNgHdEjox7ch8tOBGslZ5QI');

cookie.unsign(val, 'tobiiscool').should.equal('hello');
cookie.unsign(val, 'tobiiscool2').should.equal(false);`,

  'node-076-debug': `npm install debug

var debug = require('debug')('http')
  , http = require('http');

var name = 'fake'
  , debug = require('debug')('http:' + name)

debug('connected to %s', 'localhost:3000')
debug('sending %j', { type: 'json' })`,

  'node-079-depd': `npm install depd

var deprecate = require('depd')('my-module')

// the function is deprecated
module.exports.oldfunction = deprecate.function(function oldfunction () {
  // do something
})

module.exports.OldClass = deprecate.class(function OldClass () {
  // do something
})

module.exports.oldfunction()
// DeprecationError: my-cool-module deprecated oldfunction
//     at /home/ajb/code/node_modules/depd/index.js:25:11`,

  'node-085-escape-html': `npm install escape-html

var escape = require('escape-html');

var html = escape('foo & bar');
// -> foo &amp; bar

var html = escape('foo & bar', { "'": '&#39;' });
// -> foo &amp; bar

console.log(escape('<script>alert("XSS")</script>'));
// -> &lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;

npm run-script test`,

  'node-086-etag': `npm install etag

var etag = require('etag')

var body = res.body
res.setHeader('ETag', etag(body))

var etagbody = etag(body)
console.log(etagbody)`,

  'node-087-installation': `npm install express

const express = require('express')
const app = express()

app.get('/', function (req, res) {
  res.send('Hello World!')
})

app.listen(3000, () => console.log('Example app listening on port 3000!'))`,

  'node-091-function-bind-sup-version-badge-npm-vers': `npm install function-bind

Function.prototype.bind = require("function-bind")

Function.prototype.bind.call(function () {
  return this.foo
}.bind(this), "a", "b")`,

  'node-093-get-intrinsic-sup-version-badge-npm-vers': `npm install get-intrinsic

var GetIntrinsic = require('get-intrinsic');
var assert = require('assert');

// static methods
var array = GetIntrinsic('%Array%');
assert.equal(typeof array.from, 'function');
assert.equal(typeof array.of, 'function');

// the object is frozen and has no prototype
assert.ok(Object.isFrozen(array));`,

  'node-095-has-property-descriptors-sup-version-bad': `npm install has-property-descriptors

var hasPropertyDescriptors = require('has-property-descriptors');
var assert = require('assert');

var supported = true;
assert.equal(hasPropertyDescriptors(), true); // will be \`false\` in IE 6-8, and ES5 engines
assert.equal(hasPropertyDescriptors({ a: 1 }), true);`,

  'node-096-has-proto-sup-version-badge-npm-version-': `npm install has-proto

var hasProto = require('has-proto');
var assert = require('assert');

assert.equal(typeof hasProto(), 'boolean');
assert.equal(hasProto({}), true);
assert.equal(hasProto(Object.create(null)), false);`,

  'node-097-has-symbols-sup-version-badge-2-1-sup': `npm install has-symbols

var hasSymbols = require('has-symbols');

hasSymbols() === true; // if the environment has native Symbol support. Not polyfillable, not forgeable.
hasSymbols() === false; // if the environment does not have native Symbol support.

var hasSymbolsKinda = require('has-symbols/shams');
hasSymbolsKinda() === true; // if the environment has shams Symbol support.
hasSymbolsKinda() === false; // if the environment does not have shams Symbol support.`,

  'node-098-hasown-sup-version-badge-npm-version-svg': `npm install hasown

const assert = require('assert');
const hasOwn = require('hasown');

assert.equal(hasOwn({}, 'toString'), false);
assert.equal(hasOwn({ toString: 1 }, 'toString'), true);`,

  'node-100-usage': `npm install iconv-lite

var iconv = require('iconv-lite');

// Convert from an encoded buffer to js string.
var str = iconv.decode(Buffer.from([0x68, 0x65, 0x6c, 0x6c, 0x6f]), 'win1251');

// Convert to a buffer from a js string.
var buf = iconv.encode('Hello', 'utf8');

// Convert from a buffer in one encoding to another encoding.
var buf2 = iconv.decode(iconv.encode('привет', 'utf8'), 'win1251');`,

  'node-101-usage': `npm install inherits

var inherits = require('inherits');
var util = require('util');

// then use exactly as the standard one
util.inherits(Child, Parent);

function Parent() {}
Parent.prototype.hello = function () {
  return 'hello from Parent';
};

function Child() {}
inherits(Child, Parent);

var child = new Child();
console.log(child.hello());`,

  'node-103-require-is-property-str': `npm install is-property

var isProperty = require("is-property")

// console.logisProperty("foo") prints true
console.log(isProperty("foo")) //Prints true
console.log(isProperty("0")) //Prints false`,

  'node-104-usage-with-a-cdn': `> npm install long

import Long from "long";

var value = new Long(0xFFFFFFFF, 0x7FFFFFFF);

console.log(value.toString());`,

  'node-105-lru-cache': `npm install lru-cache --save

// hybrid module, either works
import LRUCache from 'lru-cache'

const cache = new LRUCache({
  max: 500,
  maxSize: 5000,
  ttl: 1000 * 60 * 60
})

cache.set('key', 'value')
console.log(cache.get('key'));`,

  'node-109-mime': `npm install mime

var mime = require('mime');

mime.lookup('/path/to/file.txt'); // => 'text/plain'
mime.lookup('file.txt'); // => 'text/plain'
mime.lookup('file.html'); // => 'text/html'
mime.lookup('file.json'); // => 'application/json'
mime.lookup('file.bin'); // => 'application/octet-stream'`,

  'node-110-mime-db': `npm install mime-db

// grab the db straight from GitHub
// https://cdn.jsdelivr.net/gh/jshttp/mime-db@master/db.json
var db = require('mime-db')

console.log(db['application/json']);`,

  'node-111-mime-types': `npm install mime-types

var mime = require('mime-types')

mime.lookup('json') // 'application/json'
mime.lookup('txt') // 'text/plain'
mime.extension('application/json') // 'json'`,

  'node-112-examples': `npm install ms

var ms = require('ms')

ms('2 days')  // 172800000
ms('1d')  // 86400000
ms('10h')  // 36000000
ms('2.5h')  // 9000000
ms('2h')  // 7200000`,

  'node-114-auth-plugins': `npm install mysql

const mysql = require('mysql');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'secret',
  database: 'mydb',
  authPlugins: {
    caching_sha2_password: require('mysql2').authPlugins.caching_sha2_password
  }
});

connection.query('SELECT 1', function (error, results) {
  if (error) throw error;
  console.log(results);
});`,

  'node-115-iconv-lite-pure-js-character-encoding-co': `npm install iconv-lite

var iconv = require('iconv-lite');

// Convert from an encoded buffer to a js string.
var str = iconv.decode(Buffer.from([0x68, 0x65, 0x6c, 0x6c, 0x6f]), 'win1251');

// Convert to a buffer from a js string.
var buf = iconv.encode('Hello', 'utf8');

// Convert from a buffer in one encoding to another encoding.
var buf2 = iconv.decode(iconv.encode('привет', 'utf8'), 'win1251');`,

  'node-117-lru-cache': `npm install lru-cache --save

// hybrid module, either works
import LRUCache from 'lru-cache'

const cache = new LRUCache({
  max: 500,
  maxSize: 5000,
  ttl: 1000 * 60 * 60
})

cache.set('key', 'value')
console.log(cache.get('key'));`,

  'node-119-on-finished': `npm install on-finished

var onFinished = require('on-finished')

onFinished(res, function (err, res) {
  if (err) {
    console.error('response error', err)
    return
  }
  console.log('response finished')
})`,

  'node-121-path-to-regexp': `npm install path-to-regexp

var pathToRegexp = require('path-to-regexp');

var keys = [];
var exp = pathToRegexp('/foo/:bar', keys);

function compile() {
  return keys;
}

var match = exp.exec('/foo/123');
console.log(match);
console.log(compile());`,

  'node-122-proxy-addr': `npm install proxy-addr

var proxyaddr = require('proxy-addr');

app.use(function (req, res, next) {
  var addr = proxyaddr(req, function (addr) {
    return addr === '127.0.0.1'
  })
  console.log(req.url + ' from ' + addr)
  next()
})`,

  'node-124-range-parser': `npm install range-parser

var parseRange = require('range-parser');
var range = 1024 * 1024 * 100;

// parse header from request
var res = parseRange(1000, 'bytes=0-500', { combine: true });
console.log(res); // [ { start: 0, end: 500 } ]

console.log(parseRange(1000, 'bytes=-500'));  // [ { start: 500, end: 999 } ]
console.log(parseRange(1000, 'bytes=500-'));  // [ { start: 500, end: 999 } ]`,

  'node-126-safer-node-js-buffer-api': `npm install safe-buffer

var Buffer = require('safe-buffer').Buffer

// Existing buffer code will continue to work without issues:
var buf = Buffer.alloc(5)
buf.writeUInt32LE(0xdeadbeef, 0)
console.log(buf)

// new Buffer(number) is deprecated, Buffer.alloc is preferred
var safe = Buffer.alloc(1024);
console.log(safe.length);`,

  'node-127-porting-to-the-buffer-from-buffer-alloc-': `export NODE_OPTIONS='--trace-warnings --pending-deprecation'

cat example.js

'use strict';

var buf = new Buffer(10);
buf.fill('a');

// run the example and read the deprecation warnings
node example.js`,

  'node-128-how-to-use': `cat example.unsafe.js

console.log(Buffer(20))

./node-v6.13.0-linux-x64/bin/node example.unsafe.js

// the old constructor is not standard JavaScript any more
// use Buffer.alloc(size) instead
var safe = Buffer.alloc(20);
console.log(safe);`,

  'node-129-send': `npm install send

var send = require('send');
var fs = require('fs');

app.use(function (req, res, next) {
  send(req, 'index.html')
    .pipe(res)
})

DEBUG=send node app
npm test`,

  'node-130-examples': `npm install ms

var ms = require('ms')

ms('2 days')  // 172800000
ms('1d')  // 86400000
ms('10h')  // 36000000
ms('2.5h')  // 9000000
ms('2h')  // 7200000`,

  'node-136-statuses': `npm install statuses

var status = require('statuses');

status(403) // => 'Forbidden'
status(404) // => 'Not Found'

var res = require('http').ServerResponse;
res.statusCode = 404;
console.log(res.statusMessage);`,

  'node-137-toidentifier': `npm install toidentifier

var toIdentifier = require('toidentifier')

console.log(toIdentifier('Bad Request'))
// => 'badRequest'

console.log(toIdentifier('node.js'))
// => 'nodeJs'`,

  'node-140-utils-merge': `npm install utils-merge

var merge = require('utils-merge');

var a = { foo: 'bar' }
  , b = { bar: 'baz' };

console.log(merge(a, b));
// => { foo: 'bar', bar: 'baz' }`,

  'node-141-vary': `npm install vary

var vary = require('vary')

// Append "Origin" to the Vary header of the response
vary(res, 'Origin')
res.setHeader('Vary', 'Origin')

// Append "User-Agent" to the Vary header of the response
vary(res, 'User-Agent')
console.log(res.getHeader('Vary'));`,

  'node-142-auto-deploy-node-js-app-on-aws-ec2-with-': `name: Node.js CI/CD

on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Use Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to EC2
        uses: appleboy/ssh-action@v1
        with:
          host: \${{ secrets.EC2_HOST }}
          username: ubuntu
          key: \${{ secrets.EC2_KEY }}
          script: cd /var/www/app && git pull && npm ci --production && pm2 reload app`,

  'node-144-connect-nodejs-app-with-mysql': `docker run --name mysql-container -e MYSQL_ROOT_PASSWORD=root -p 3306:3306 -d mysql:latest

sudo docker exec -it mysql-container mysql -uroot -proot

CREATE USER 'newuser'@'%' IDENTIFIED BY 'newpassword';
GRANT ALL PRIVILEGES ON mydatabase.* TO 'newuser'@'%';
FLUSH PRIVILEGES;

npm install mysql
node app.js`,

  'node-147-deploy-nodejs-mysql-app-in-kubernetes': `echo "Build the Docker image"
docker build -t minhaz71/nodejs-mysql-app:latest .

# Push the image to Docker Hub
docker login
docker push minhaz71/nodejs-mysql-app:latest

# Create the deployment and the service
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml

kubectl get pods
kubectl get services`,

  'node-148-deploying-a-node-js-and-mysql-applicatio': `echo "Check the status of pods"
kubectl get pods -o wide

echo "Check the status of services"
kubectl get services

echo "NAME                          READY   STATUS    RESTARTS   AGE"
echo "nodejs-mysql-app-7d9f4b6c5d   1/1     Running   0          2m"

# follow the logs of the application pod
kubectl logs -f deployment/nodejs-mysql-app`,

  'go-031-go-rest-api-with-postgresql-in-docker-co': `mkdir -p go-rest-postgres/cmd/server \\
         go-rest-postgres/internal/database \\
         go-rest-postgres/internal/handler \\
         go-rest-postgres/internal/model

cd go-rest-postgres

go mod init go-rest-postgres
go get github.com/lib/pq
go get github.com/gorilla/mux

go-rest-postgres/
├── cmd/
│   └── server/
│       └── main.go
├── internal/
│   ├── database/
│   │   └── database.go
│   ├── handler/
│   │   └── user_handler.go
│   └── model/
│       └── user.go
├── go.mod
└── docker-compose.yml`,
  'go-032-the-foundation-from-standard-library-to-': `package main

import (
	"fmt"
	"net/http"
)

// Define the handler of the root route.
func indexHandler(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintln(w, "Welcome to GoExpress!")
}

func main() {
	// Define the route and the handler that answers it.
	http.HandleFunc("/", indexHandler)

	fmt.Println("Server starting on port 8080...")

	err := http.ListenAndServe(":8080", nil)
	if err != nil {
		fmt.Println("Error starting server:", err)
	}
}`,
  'go-033-the-context-wrapper': `lab-2/
└── goexpress/
    ├── context.go
    ├── engine.go
    └── go.mod

context.go:

\`\`\`go
package goexpress

import (
	"encoding/json"
	"net/http"
)

// Context wraps the standard library request and response,
// providing a simplified developer experience.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
}

// newContext is the internal factory for creating a Context per request
func newContext(w http.ResponseWriter, r *http.Request) *Context {
	return &Context{
		Writer: w,
		Req:    r,
		Path:   r.URL.Path,
		Method: r.Method,
	}
}

// JSON sends a JSON response with a status code
func (c *Context) JSON(code int, data interface{}) {
	c.Writer.Header().Set("Content-Type", "application/json")
	c.Writer.WriteHeader(code)
	json.NewEncoder(c.Writer).Encode(data)
}
\`\`\``,
  'go-034-full-resource-management-crud': `package goexpress

import (
	"encoding/json"
	"net/http"
)

// RouteHandler is the signature every route of the framework uses.
type RouteHandler func(c *Context)

type Engine struct {
	router map[string]RouteHandler
}

func New() *Engine {
	return &Engine{router: make(map[string]RouteHandler)}
}

func (e *Engine) GET(path string, handler RouteHandler) {
	e.router["GET-"+path] = handler
}

// POST registers a new POST route for creating data
func (e *Engine) POST(path string, handler RouteHandler) {
	e.router["POST-"+path] = handler
}

// PUT registers a new PUT route for updating data
func (e *Engine) PUT(path string, handler RouteHandler) {
	e.router["PUT-"+path] = handler
}

// DELETE registers a new DELETE route for removing data
func (e *Engine) DELETE(path string, handler RouteHandler) {
	e.router["DELETE-"+path] = handler
}

func (e *Engine) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	key := r.Method + "-" + r.URL.Path
	if routeHandler, ok := e.router[key]; ok {
		c := newContext(w, r)
		routeHandler(c)
		return
	}
	http.NotFound(w, r)
}`,
  'go-035-dynamic-routing': `package goexpress

import (
	"encoding/json"
	"net/http"
	"strings"
)

// RouteHandler is the signature every route of the framework uses.
type RouteHandler func(c *Context)

// route holds the pattern of a path and the handler that answers it.
type route struct {
	segments []string
	handler  RouteHandler
}

// Engine matches the path of a request against the registered routes.
type Engine struct {
	routes []route
}

// Define adds a route to the engine.
func (e *Engine) Define(pattern string, handler RouteHandler) {
	e.routes = append(e.routes, route{
		segments: strings.Split(strings.Trim(pattern, "/"), "/"),
		handler:  handler,
	})
}

// match reports whether the path of the request matches the pattern.
func (e *Engine) match(path string) (*route, map[string]string, bool) {
	parts := strings.Split(strings.Trim(path, "/"), "/")
	for _, r := range e.routes {
		if len(r.segments) != len(parts) {
			continue
		}
		params := map[string]string{}
		matched := true
		for i, segment := range r.segments {
			if strings.HasPrefix(segment, ":") {
				params[segment[1:]] = parts[i]
				continue
			}
			if segment != parts[i] {
				matched = false
				break
			}
		}
		if matched {
			return &r, params, true
		}
	}
	return nil, nil, false
}

// JSON sends a JSON response with a status code
func (c *Context) JSON(code int, data interface{}) {
	c.Writer.Header().Set("Content-Type", "application/json")
	c.Writer.WriteHeader(code)
	json.NewEncoder(c.Writer).Encode(data)
}`,
  'go-036-the-middleware-pipeline': `package goexpress

import (
	"encoding/json"
	"net/http"
)

// RouteHandler is the signature every route of the framework uses.
type RouteHandler func(c *Context)

// Middleware is a handler that runs before and after the route handler.
type Middleware func(RouteHandler) RouteHandler

type Engine struct {
	router      map[string]RouteHandler
	middlewares []Middleware
}

// Use adds a middleware to the chain of the engine.
func (e *Engine) Use(mw Middleware) {
	e.middlewares = append(e.middlewares, mw)
}

func (e *Engine) GET(path string, handler RouteHandler) {
	e.router["GET-"+path] = handler
}

// ServeHTTP runs the chain of the middlewares around the route handler.
func (e *Engine) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	key := r.Method + "-" + r.URL.Path
	handler, ok := e.router[key]
	if !ok {
		http.NotFound(w, r)
		return
	}
	for i := len(e.middlewares) - 1; i >= 0; i-- {
		handler = e.middlewares[i](handler)
	}
	c := newContext(w, r)
	handler(c)
}

// JSON sends a JSON response with a status code
func (c *Context) JSON(code int, data interface{}) {
	c.Writer.Header().Set("Content-Type", "application/json")
	c.Writer.WriteHeader(code)
	json.NewEncoder(c.Writer).Encode(data)
}`,
  'go-037-route-grouping-scoped-middleware': `package goexpress

import (
	"encoding/json"
	"net/http"
)

// RouterGroup manages prefixed routes and their specific middlewares.
type RouterGroup struct {
	prefix      string
	middlewares []RouteHandler // Middlewares specifically for this group
	engine      *Engine        // Pointer to the main engine to access the router
}

// Group creates a new sub-group from the current group.
func (group *RouterGroup) Group(prefix string) *RouterGroup {
	engine := group.engine
	newGroup := &RouterGroup{
		prefix: group.prefix + prefix,
		engine: engine,
	}

	// Copying the slice safely
	newGroup.middlewares = make([]RouteHandler, len(group.middlewares))
	copy(newGroup.middlewares, group.middlewares)

	return newGroup
}

// GET registers a route inside the group.
func (group *RouterGroup) GET(pattern string, handler RouteHandler) {
	group.engine.GET(group.prefix+pattern, handler)
}

// JSON sends a JSON response with a status code
func (c *Context) JSON(code int, data interface{}) {
	c.Writer.Header().Set("Content-Type", "application/json")
	c.Writer.WriteHeader(code)
	json.NewEncoder(c.Writer).Encode(data)
}`,
  'go-038-cors-support-preflight-security': `package goexpress

import (
	"encoding/json"
	"net/http"
)

// SetHeader attaches a key-value pair to the HTTP response headers.
func (c *Context) SetHeader(key string, value string) {
	c.Writer.Header().Set(key, value)
}

// JSON sends a JSON response with a status code
func (c *Context) JSON(code int, data interface{}) {
	c.Writer.Header().Set("Content-Type", "application/json")
	c.Writer.WriteHeader(code)
	json.NewEncoder(c.Writer).Encode(data)
}

// CORS is the middleware that answers the preflight requests.
func CORS() RouteHandler {
	return func(c *Context) {
		c.SetHeader("Access-Control-Allow-Origin", "*")
		c.SetHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
		c.SetHeader("Access-Control-Allow-Headers", "Content-Type, Authorization")
		if c.Method == "OPTIONS" {
			c.Writer.WriteHeader(http.StatusNoContent)
			return
		}
		c.Next()
	}
}`,
  'go-039-jwt-authentication': `package goexpress

import (
	"encoding/json"
	"net/http"
)

// Context carries the request and the response of one request.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string

	// The execution chain and state pointer
	handlers []RouteHandler
	index    int8
}

// JSON sends a JSON response with a status code
func (c *Context) JSON(code int, data interface{}) {
	c.Writer.Header().Set("Content-Type", "application/json")
	c.Writer.WriteHeader(code)
	json.NewEncoder(c.Writer).Encode(data)
}

// Header returns the value of a request header.
func (c *Context) Header(key string) string {
	return c.Req.Header.Get(key)
}`,
  'go-040-data-binding-validation': `package goexpress

import (
	"encoding/json"
	"errors"
	"net/http"
	"reflect"
	"strings"
)

// Bind decodes the body of the request into the value that is passed in.
func (c *Context) Bind(dest interface{}) error {
	if c.Req.Body == nil {
		return errors.New("the request has no body")
	}
	if err := json.NewDecoder(c.Req.Body).Decode(dest); err != nil {
		return err
	}
	return Validate(dest)
}

// Validate checks the tags of the fields of a struct.
func Validate(value interface{}) error {
	rv := reflect.ValueOf(value)
	if rv.Kind() != reflect.Ptr || rv.IsNil() {
		return errors.New("the value to validate has to be a pointer")
	}
	rv = rv.Elem()
	if rv.Kind() != reflect.Struct {
		return nil
	}
	rt := rv.Type()
	for i := 0; i < rt.NumField(); i++ {
		field := rt.Field(i)
		tag := field.Tag.Get("validate")
		if tag == "" {
			continue
		}
		rules := strings.Split(tag, ",")
		value := rv.Field(i)
		for _, rule := range rules {
			switch {
			case rule == "required" && value.IsZero():
				return errors.New("the field " + field.Name + " is required")
			case strings.HasPrefix(rule, "min="):
				min := strings.TrimPrefix(rule, "min=")
				if value.Kind() == reflect.String && len(value.String()) < atoi(min) {
					return errors.New("the field " + field.Name + " is too short")
				}
			}
		}
	}
	return nil
}`,
  'go-041-recovery-structured-logging': `package goexpress

import (
	"encoding/json"
	"net/http"
)

// Context carries the request and the response of one request.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string

	handlers []RouteHandler
	index    int8

	// The status code that is written at the end of the request
	StatusCode int
}

// JSON sends a JSON response with a status code
func (c *Context) JSON(code int, data interface{}) {
	c.Writer.Header().Set("Content-Type", "application/json")
	c.Writer.WriteHeader(code)
	json.NewEncoder(c.Writer).Encode(data)
}

// Recovery is the middleware that catches a panic of a route handler.
func Recovery() RouteHandler {
	return func(c *Context) {
		defer func() {
			if err := recover(); err != nil {
				c.JSON(http.StatusInternalServerError, map[string]string{
					"error": "the request could not be handled",
				})
			}
		}()
		c.Next()
	}
}`,
  'go-042-goroutines': `package main

import (
	"fmt"
	"time"
)

func sayHello(n int) {
	for i := 1; i <= n; i++ {
		fmt.Printf("Hello count : %d \\n", i)
	}
}

func main() {
	go sayHello(5)
	time.Sleep(100 * time.Millisecond)  // Wait so goroutine can execute
}`,
  'go-043-how-go-schedules-goroutines': `package main

import (
	"fmt"
	"runtime"
	"time"
)

func main() {
	fmt.Println("the number of logical CPUs is", runtime.NumCPU())
	fmt.Println("GOMAXPROCS is", runtime.GOMAXPROCS(0))

	// the scheduler runs the goroutines on the threads of the machine
	for i := 0; i < 5; i++ {
		go func(id int) {
			fmt.Printf("goroutine %d is running on thread %d\\n", id, runtime.GOMAXPROCS(0))
		}(i)
	}

	time.Sleep(100 * time.Millisecond)
}`,
  'go-044-channels-unbuffered-channels': `package main

import "fmt"

// "Don't communicate by sharing memory; share memory by communicating."

func main() {
	// an unbuffered channel: the sender waits for the receiver
	messages := make(chan string)

	go func() {
		messages <- "ping"
	}()

	msg := <-messages
	fmt.Println(msg)
}`,
  'go-046-closing-channels-range-over-channels': `package main

import "fmt"

func main() {
	ch := make(chan int, 3)

	ch <- 1
	ch <- 2
	ch <- 3
	close(ch)

	// the comma-ok idiom tells a closed channel from a value
	value, ok := <-ch
	fmt.Println(value, ok)

	// the range loop ends when the channel is closed
	for value := range ch {
		// process value
		fmt.Println(value)
	}
}`,
  'go-047-understanding-select-statement': `package main

import (
	"fmt"
	"time"
)

func main() {
	ch1 := make(chan string)
	ch2 := make(chan string)

	go func() {
		time.Sleep(100 * time.Millisecond)
		ch1 <- "from channel 1"
	}()

	go func() {
		time.Sleep(200 * time.Millisecond)
		ch2 <- "from channel 2"
	}()

	select {
	case msg := <-ch1:
		// ch1 has data ready
		fmt.Println(msg)
	case msg := <-ch2:
		// ch2 has data ready
		fmt.Println(msg)
	case <-time.After(500 * time.Millisecond):
		// nothing was ready in time
		fmt.Println("timeout")
	}
}`,
  'go-048-waitgroups': `package main

import (
	"fmt"
	"sync"
)

func worker(id int, wg *sync.WaitGroup) {
	defer wg.Done()
	fmt.Printf("worker %d is done\\n", id)
}

func main() {
	var wg sync.WaitGroup
	// wg is ready to use

	// WRONG: Add inside goroutine - race condition!
	// go func() {
	// 	wg.Add(1)
	// 	defer wg.Done()
	// }()
	// wg.Wait()

	// CORRECT: Add before go
	wg.Add(1)
	go worker(1, &wg)

	wg.Wait()
	fmt.Println("every worker is finished")
}`,
  'go-049-mutexes-mutex-rwmutex': `package main

import (
	"fmt"
	"sync"
	"time"
)

// SafeCounter is a thread-safe counter
type SafeCounter struct {
	mu    sync.Mutex
	value int
}

// Increment increments the counter safely
func (c *SafeCounter) Increment() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.value++
}

func main() {
	counter := &SafeCounter{}

	var mu sync.Mutex
	mu.Lock()
	// critical section - only one goroutine at a time
	mu.Unlock()

	var wg sync.WaitGroup
	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			counter.Increment()
		}()
	}
	wg.Wait()

	time.Sleep(10 * time.Millisecond)
	fmt.Println("the counter is", counter.value)
}`,
  'go-050-sync-once-cond-pool-in-sync-package': `package main

import (
	"fmt"
	"sync"
	"time"
)

var once sync.Once

func main() {
	once.Do(func() {
		fmt.Println("This runs once")
	})
	once.Do(func() {
		fmt.Println("This never runs")
	})

	// the condition variable of the sync package
	var mu sync.Mutex
	cond := sync.NewCond(&mu)

	mu.Lock()
	for !ready {
		cond.Wait() // releases mu, sleeps, reacquires mu
	}
	mu.Unlock()

	// the pool reuses the objects that are put back into it
	pool := &sync.Pool{}
	pool.Put("first")
	fmt.Println(pool.Get())

	time.Sleep(10 * time.Millisecond)
}`,
  'go-051-context-basics-cancellation': `package main

import (
	"context"
	"fmt"
	"time"
)

// The Context type is the interface every context implements.
type Context interface {
	Deadline() (deadline time.Time, ok bool)
	Done() <-chan struct{}
	Err() error
	Value(key any) any
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	go func() {
		time.Sleep(100 * time.Millisecond)
		cancel()
	}()

	select {
	case <-ctx.Done():
		fmt.Println("the context was canceled:", ctx.Err())
	case <-time.After(time.Second):
		fmt.Println("the work finished in time")
	}
}`,
  'go-053-afterfunc-withoutcancel-real-world-usage': `package main

import (
	"context"
	"fmt"
	"os"
	"sync"
	"time"
)

func processFile(ctx context.Context, filename string, wg *sync.WaitGroup) error {
	wg.Add(1)
	file, err := os.Open(filename)
	if err != nil {
		return err
	}

	// Auto-cleanup on cancellation
	stop := context.AfterFunc(ctx, func() {
		fmt.Println("Context canceled - closing file")
		file.Close()
	})
	defer stop() // Cancel cleanup if we finish normally

	for i := 0; i < 10; i++ {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		time.Sleep(20 * time.Millisecond)
	}

	return file.Close()
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	var wg sync.WaitGroup
	go func() {
		wg.Wait()
		cancel()
	}()

	if err := processFile(ctx, "example.txt", &wg); err != nil {
		fmt.Println("error:", err)
	}
}`,
  'go-055-concurrency-pattern-fan-out-fan-in': `package main

import (
	"fmt"
	"sync"
	"time"
)

func merge(channels ...<-chan int) <-chan int {
	out := make(chan int)
	var wg sync.WaitGroup

	for _, ch := range channels {
		wg.Add(1)
		go func(c <-chan int) {
			defer wg.Done()
			for val := range c {
				out <- val
			}
		}(ch)
	}

	go func() {
		wg.Wait()
		close(out)
	}()

	return out
}

func main() {
	// the slow stage is run in parallel instead of one after the other
	jobs := make(chan int, 10)
	var wg sync.WaitGroup

	for w := 1; w <= 3; w++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			for job := range jobs {
				fmt.Printf("Worker %d: processing job %d\\n", id, job)
				time.Sleep(100 * time.Millisecond)
			}
		}(w)
	}

	go func() {
		for i := 1; i <= 10; i++ {
			jobs <- i
		}
		close(jobs)
	}()

	wg.Wait()
}`,
  'go-056-concurrency-pattern-worker-pools': `package main

import (
	"fmt"
	"sync"
	"time"
)

// Job represents a unit of work.
type Job struct {
	ID    int
	Value int
}

// Result represents the outcome of processing a job.
type Result struct {
	JobID  int
	Output int
}

func worker(jobs <-chan Job, results chan<- Result, wg *sync.WaitGroup) {
	defer wg.Done()
	for job := range jobs {
		time.Sleep(50 * time.Millisecond)
		results <- Result{JobID: job.ID, Output: job.Value * 2}
	}
}

func main() {
	jobs := make(chan Job, 100)
	results := make(chan Result, 100)

	var wg sync.WaitGroup
	for w := 1; w <= 3; w++ {
		wg.Add(1)
		go worker(jobs, results, &wg)
	}

	for i := 1; i <= 10; i++ {
		jobs <- Job{ID: i, Value: i}
	}
	close(jobs)

	go func() {
		wg.Wait()     // Block until every worker's wg.Done() has been called
		close(results) // Now it's safe - no worker will send again
	}()

	for result := range results {
		fmt.Printf("job %d produced %d\\n", result.JobID, result.Output)
	}
}`,
  'go-057-race-conditions-detection': `package main

import (
	"fmt"
	"sync"
)

func main() {
	counter := 0
	var wg sync.WaitGroup

	// Launch 1000 goroutines, each incrementing the counter
	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			counter++ // READ -> ADD -> WRITE (not atomic!)
		}()
	}

	wg.Wait()
	fmt.Printf("Expected: 1000, Got: %d\\n", counter)

	// the race detector finds the problem
	// go run -race main.go
}`,
  'go-058-atomic-operations': `package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

func main() {
	counter := 0
	var mu sync.Mutex
	var wg sync.WaitGroup

	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			mu.Lock()
			counter++
			mu.Unlock()
		}()
	}

	wg.Wait()
	fmt.Printf("Expected: 1000, Got: %d\\n", counter)

	// the same counter without a lock
	var atomicCounter int64
	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			atomic.AddInt64(&atomicCounter, 1)
		}()
	}
	wg.Wait()
	fmt.Printf("Expected: 1000, Got: %d\\n", atomicCounter)
}`,
  'go-059-error-handling-graceful-shutdown': `package main

import (
	"context"
	"errors"
	"fmt"
	"os"
	"os/signal"
	"sync"
	"syscall"
)

func Create(ctx context.Context, wg *sync.WaitGroup, errCh chan<- error) {
	defer wg.Done()
	for {
		select {
		case <-ctx.Done():
			return
		case err := <-errCh:
			if err != nil {
				fmt.Println("the worker failed:", err)
			}
		}
	}
}

func main() {
	// Create a basic error with a static message
	err := errors.New("this is a basic error")
	fmt.Println("Error:", err)

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	errCh := make(chan error, 8)
	var wg sync.WaitGroup
	for i := 0; i < 4; i++ {
		wg.Add(1)
		go Create(ctx, &wg, errCh)
	}

	// the service stops when a signal arrives
	sigs := make(chan os.Signal, 1)
	signal.Notify(sigs, syscall.SIGINT, syscall.SIGTERM)
	go func() {
		<-sigs
		cancel()
	}()

	wg.Wait()
	close(errCh)
}`,
  'go-060-go-concurrency-labs-learning-plan': `# Go Concurrency Labs

A sequential learning path covering Go concurrency concepts from fundamentals
to advanced patterns.

▼ ▼

Lab 01: Goroutines
Lab 02: Goroutines (the scheduler)

Labs 02-05: Channels    Labs 06-08: Sync Package
Lab 09: Context Package
Lab 10: Concurrency Patterns
Lab 11: Race Conditions and Testing
Lab 12: Advanced Topics and Best Practices

▼ ▼

Module 1: Foundations of Concurrency
Module 2: Channels - Communication Between Goroutines
Module 3: Sync Package - Synchronization Primitives
Module 4: Context Package - Cancellation and Deadlines
Module 5: Concurrency Patterns
Module 6: Race Conditions and Testing
Module 7: Advanced Topics and Best Practices`,
  'go-065-go-maps': `package main

import "fmt"

// Method 1: the declaration of a map
type Contact struct {
	Name  string
	Phone string
}

func main() {
	contacts := map[string]Contact{
		"alice": {Name: "Alice", Phone: "0123456789"},
	}

	// a map with the zero value of its type
	var empty map[string]string

	// a map that is made ready to be written to
	phonebook := make(map[string]string)

	phonebook["Alice"] = "0123456789"

	// the read of a map that may not have the key
	if phone, ok := phonebook["Alice"]; ok {
		fmt.Println("Alice is at", phone)
	}

	// the delete of a key
	delete(phonebook, "Alice")

	fmt.Println(len(contacts), len(empty), len(phonebook))
}`,
  'go-066-maps': `mkdir -p phonebook
cd phonebook
go mod init github.com/yourusername/phonebook

# the phone book is a map of the name to the number
# the hotel front desk is the model of a map: the guest name is the key
# and the room number is the value

go test ./...`,
  'go-069-go-arrays-memory-internals': `package main

import "fmt"

func main() {
	// Method 1: Declare with zero values
	var arr1 [5]int                    // [0, 0, 0, 0, 0]

	// Method 2: Declare with initial values
	var arr2 [5]int = [5]int{1, 2, 3, 4, 5}

	// Method 3: Short declaration with values
	arr3 := [5]int{1, 2, 3, 4, 5}

	// Method 4: the compiler works out the size from the elements
	arr4 := [...]int{1, 2, 3, 4, 5}

	fmt.Println(arr1, arr2, arr3, arr4)
}`,
  'go-070-go-slices': `package main

import "fmt"

func main() {
	// Method 1: a Slice from an array literal
	colors := []string{"Red", "Green", "Blue"}

	// Method 2: a Slice with the make built-in
	days := make([]string, 3)
	days[0] = "Monday"

	// Method 3: a Slice from an array
	var arr [5]int = [5]int{1, 2, 3, 4, 5}
	slice := arr[1:4]

	fmt.Println(colors, days, slice, len(colors), cap(slice))
}`,
  'go-071-the-foundation-protobuf-unary-rpc': `mkdir -p go-grpc-lab/
cd go-grpc-lab/

go mod init go-grpc-lab

# the protobuf compiler is needed to turn the .proto files into Go code
sudo apt update
sudo apt install -y protobuf-compiler
protoc --version

# the plugin that generates the Go code
go install google.golang.org/protobuf/cmd/protoc-gen-go@latest
go install google.golang.org/grpc/cmd/protoc-gen-go-grpc@latest

# the generated code lands in the gen folder
protoc --go_out=. --go_opt=paths=source_relative \\
       --go-grpc_out=. --go-grpc_opt=paths=source_relative \\
       proto/*.proto`,
  'go-074-middleware-unary-stream-interceptors': `package main

import (
	"context"
	"fmt"
	"log"
	"time"

	"google.golang.org/grpc"
)

// loggingInterceptor logs every unary call.
func loggingInterceptor(ctx context.Context, req interface{},
	info *grpc.UnaryServerInfo, handler grpc.UnaryHandler) (interface{}, error) {
	start := time.Now()
	resp, err := handler(ctx, req)
	log.Printf("unary call %s took %s", info.FullMethod, time.Since(start))
	return resp, err
}

// streamInterceptor logs every stream.
func streamInterceptor(srv interface{}, ss grpc.ServerStream,
	info *grpc.StreamServerInfo, handler grpc.StreamHandler) error {
	start := time.Now()
	err := handler(srv, ss)
	log.Printf("stream %s took %s", info.FullMethod, time.Since(start))
	return err
}

func main() {
	server := grpc.NewServer(
		grpc.UnaryInterceptor(loggingInterceptor),
		grpc.StreamInterceptor(streamInterceptor),
	)

	fmt.Println("the gRPC server is listening on :50051")
	log.Fatal(server.Serve(lis))
}`,
  'go-075-securing-the-wire-tls-metadata-authentic': `mkdir -p certs
openssl req -x509 -newkey rsa:4096 -days 365 -nodes \\
    -keyout certs/server.key \\
    -out certs/server.pem \\
    -subj "/CN=localhost" \\
    -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"

# the server reads the certificate and the key and serves TLS
creds, err := credentials.NewServerTLSFromFile("certs/server.pem", "certs/server.key")
if err != nil {
    log.Fatal(err)
}

server := grpc.NewServer(grpc.Creds(creds))

# the client sends the token in the metadata of the call
ctx := metadata.AppendToOutgoingContext(context.Background(), "authorization", "Bearer "+token)`,
  'go-078-instrumenting-go-applications-with-prome': `sudo apt update
sudo apt install golang-go
go version

# Clone the repository of the book API
git clone https://github.com/imon-labs/Monitoring-Go-Application.git
cd Monitoring-Go-Application

# the metrics of the application are exposed on the /metrics endpoint
go run cmd/server/main.go
curl http://localhost:8080/metrics`,
  'go-079-integrating-prometheus-for-metrics-colle': `# Clone the repository of the book API
git clone https://github.com/imon-labs/Monitoring-Go-Application.git
cd Monitoring-Go-Application

# Prometheus is started next to the API with Docker Compose
docker compose up -d prometheus

# the scrape config of the API
#   - job_name: book-api
#     static_configs:
#       - targets: ['book-api:8080']

curl http://localhost:9090/api/v1/targets`,
  'go-080-building-grafana-dashboards-for-visualiz': `# Clone the repository of the book API
git clone https://github.com/imon-labs/Monitoring-Go-Application.git
cd Monitoring-Go-Application

# Grafana is started next to Prometheus with Docker Compose
docker compose up -d grafana

# the datasource of Grafana points at Prometheus
#   url: http://prometheus:9090

# the dashboards are imported from the grafana folder
#   grafana/dashboards/book-api.json

open http://localhost:3000`,
  'go-081-deploying-go-rest-api-on-kubernetes': `# Clone the repository of the book API
git clone https://github.com/imon-labs/Monitoring-Go-Application.git
cd Monitoring-Go-Application

# the manifests of the deployment and of the service
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

kubectl get pods
kubectl get svc book-api`,
  'go-082-deploying-go-rest-api-with-prometheus-on': `# Clone the repository of the book API
git clone https://github.com/imon-labs/Monitoring-Go-Application.git
cd Monitoring-Go-Application

# Prometheus is deployed with a persistent volume of its own
kubectl apply -f k8s/prometheus-pvc.yaml
kubectl apply -f k8s/prometheus-deployment.yaml
kubectl apply -f k8s/prometheus-service.yaml

# the service monitor tells Prometheus where the API is
kubectl apply -f k8s/servicemonitor.yaml

kubectl get pods -l app=prometheus`,
  'go-083-deploying-go-rest-api-with-prometheus-an': `# Clone the repository of the book API
git clone https://github.com/imon-labs/Monitoring-Go-Application.git
cd Monitoring-Go-Application

# Grafana is deployed with a persistent volume of its own
kubectl apply -f k8s/grafana-pvc.yaml
kubectl apply -f k8s/grafana-deployment.yaml
kubectl apply -f k8s/grafana-service.yaml

# the dashboards are loaded from a config map
kubectl apply -f k8s/grafana-dashboard-configmap.yaml

kubectl get pods -l app=grafana`,
  'go-084-go-concurrency-patterns-building-an-ec2-': `git clone -b simple-ec2-api https://github.com/imon-labs/VM-LaunchPad.git
cd VM-LaunchPad

# the project layout
VM-LaunchPad/
├── cmd/server/main.go
├── internal/
│   ├── api/handlers/
│   ├── service/
│   └── model/
└── go.mod

go mod tidy
go build ./...

go run cmd/server/main.go`,
  'go-085-gobox-process-manager-lab': `# Initialize a new module in the gobox directory
mkdir gobox
cd gobox
go mod init <module-path>

# Example go.mod
#   module github.com/yourusername/gobox
#
#   go 1.23.4

gobox/
├── go.mod           # Go module definition
├── main.go          # Application entry point and REPL loop
├── process.go       # Process types and struct definitions
├── registry.go      # Process storage
├── commands.go      # Command handler and dispatcher
├── filters.go       # Filter functions and factory
├── errors.go        # Custom errors
└── utils.go         # Validation and utilities`,
  'go-086-gobox-process-manager-lab': `mkdir gobox
cd gobox
go mod init github.com/yourusername/gobox

# the module of the process manager
#   module github.com/yourusername/gobox
#
#   go 1.23.4

gobox/
├── go.mod
├── main.go
├── process.go
├── registry.go
├── commands.go
├── filters.go
├── errors.go
└── utils.go

go build ./...`,

  'orm-001-database-and-table-creation-with-sqlite': `# Without an ORM (raw SQL):
SELECT * FROM users WHERE email = 'user@example.com';

# With an ORM (Django style):
user = User.objects.get(email='user@example.com')

# With an ORM (SQLAlchemy style):
user = session.query(User).filter(email='user@example.com').one()

# the connection is opened with the sqlite3 module that ships with Python
import sqlite3

conn = sqlite3.connect("./test.db")

# the table definitions are plain Python classes
from imonframe.orm import Database, Table, Column, ForeignKey


class User(Table):
    email = Column(str)
    name = Column(str)


class Post(Table):
    title = Column(str)
    user = ForeignKey(User)

# the SQL is generated from the class definitions
db = Database("./test.db")
db.create(User)
db.create(Post)

# the tables of the connection are listed
print(db.tables)`,
  'orm-002-creating-instances-and-inserting-rows-in': `# the class defines the tables of the database
from imonframe.orm import Table, Column, ForeignKey


class Author(Table):
    name = Column(str)
    age = Column(int)


class Book(Table):
    title = Column(str)
    published = Column(bool)
    author = ForeignKey(Author)

# an instance is created with keyword arguments, the columns are
# the attributes of the class
nabil = Author(name="Ahnaf Nabil", age=24)
minhaz = Author(name="Minhaz Jisun", age=24)

# the instance is stored as a row
db.save(nabil)
db.save(minhaz)

# the generated INSERT statement uses parameters instead of
# string concatenation
INSERT INTO author (age, name) VALUES (?, ?);`,
  'orm-003-querying-data-with-select-statements': `# the instances are created and saved
nabil = Author(name="Ahnaf Nabil", age=24)
minhaz = Author(name="Minhaz Jisun", age=24)

db.save(nabil)
db.save(minhaz)

# every row of the table comes back as an object
authors = db.all(Author)
print(len(authors))        # 2
print(authors[0].name)     # "Ahnaf Nabil"

# a single object is fetched by its id
nabil_from_db = db.get(Author, id=1)
print(nabil_from_db.name)  # "Ahnaf Nabil"
print(nabil_from_db.age)   # 24

# the Authorname attribute is set on the instance
nabil_from_db.Authorname = "Ahnaf"
print(nabil_from_db.Authorname)

# a foreign key is resolved into the related object
book = db.get(Book, id=1)
print(book.author.name)`,
  'orm-004-implementing-update-and-delete-operation': `# the instance is created and saved first
nabil = Author(name="Ahnaf Nabil", age=24)
db.save(nabil)

# the attributes of the object are changed
nabil.age = 25
nabil.name = "Nabil Ahmed"

# the UPDATE statement is generated with parameters
db.update(nabil)

# the DELETE statement removes the row
db.delete(Author, id=1)

# the generated statements look like this
UPDATE author SET age = ?, name = ? WHERE id = ?;
DELETE FROM author WHERE id = ?;

# the Authorname attribute is still available on the instance
nabil.Authorname = "Ahnaf"`,
  'orm-005-integrating-orm-with-web-framework-and-p': `# Without database (in-memory):
POST /books -> Store in Python list -> Data lost on restart

# With database (ORM):
POST /books -> Save to database -> Data persists forever

# the old handler reads from a Python list
@app.route("/books")
def index(req, resp):
    books = book_storage.all()

# the new handler reads from the database
@app.route("/books")
def index(req, resp):
    books = db.all(Book)

# the ORM is published to PyPI and then installed
pip install imonframe==0.0.3

# the model of the application is defined with the ORM
class Book(Table):
    title = Column(str)
    published = Column(bool)
    author = ForeignKey(Author)`,
  'webframework-001-building-your-first-python-web-applicati': `from wsgiref.simple_server import make_server


def application(environ, start_response):
    # the request arrives in the environ dictionary
    # HTTP_HOST: localhost:8000
    # PATH_INFO: /
    # REQUEST_METHOD: GET

    response_body = [
        f'{key}: {value}' for key, value in sorted(environ.items())
    ]
    response_body = '\\n'.join(response_body)

    status = '200 OK'
    response_headers = [
        ('Content-type', 'text/plain'),
    ]

    start_response(status, response_headers)

    return [response_body.encode('utf-8')]


server = make_server('localhost', 8000, app=application)
print("Serving on http://localhost:8000")
server.serve_forever()`,
  'webframework-002-building-request-handlers-and-routing-sy': `# From Lab 01 - Raw WSGI application
def application(environ, start_response):
    # environ contains: REQUEST_METHOD, PATH_INFO, QUERY_STRING, etc.
    response_body = f"Path: {environ['PATH_INFO']}"
    start_response('200 OK', [('Content-type', 'text/plain')])
    return [response_body.encode('utf-8')]


# the framework keeps the handlers in a routing table
class API:
    def __init__(self):
        self.routes = {}

    def route(self, path):
        def decorator(handler):
            self.routes[path] = handler
            return handler
        return decorator


app = API()


@app.route("/home")
def home(request, response):
    response.text = "Hello from the HOME page"


@app.route("/books/{id}")
def book_detail(request, response, id):
    response.text = f"Book #{id}"

# the application is a WSGI callable
def application(environ, start_response):
    request = Request(environ)
    response = Response()
    handler, params = app.resolve(request.path)
    handler(request, response, **params)
    return response(environ, start_response)`,
  'webframework-004-unit-testing-and-test-client-implementat': `# The old way: a Tedious manual process.
echo "Tedious manual process"
gunicorn app:app
curl http://localhost:8000/books     # Test GET
curl -X POST http://localhost:8000/books  # Test POST
# Check logs for errors... repeat for every change

# the test client replaces the manual process
pip3 install pytest pytest-cov requests requests-wsgi-adapter


def test_client():
    client = TestClient(app)
    return client


client = test_client()
response = client.get("/books")
assert response.status_code == 200

# the whole suite runs without a running server
pytest test_imonframe.py
pytest --cov=imonframe --cov-report=html`,
  'webframework-005-django-style-routes-and-template-system-': `# Decorator-based routing (Flask-style)
@app.route("/books/{id:d}")
def book_detail(request, response, id):
    response.text = f"Book #{id}"


# Django-style routing registers the handler explicitly
app.add_route("/books/{id:d}", book_detail)


# the template system renders the HTML with Jinja2
@app.route("/books/{id:d}")
def book_detail(request, response, id):
    book = db.get(Book, id=id)
    response.html = app.template("book_detail.html", {"book": book})`,
  'webframework-006-exception-handling-and-static-file-servi': `# the framework can handle the exception that a route raises
@app.error(404)
def not_found(req, resp):
    resp.text = "Page not found"


@app.error(500)
def server_error(req, resp):
    resp.text = "Something went wrong"


# the static files are served with WhiteNoise
from whitenoise import WhiteNoise

app = API()
app.wsgi_app = WhiteNoise(app.wsgi_app, root="static")


@app.route("/page")
def page_handler(req, resp):
    resp.text = app.template("page.html", {"title": "A page"})

# the templates live in the templates directory of the framework
# and the stylesheets live in the static directory`,
  'webframework-007-middleware-architecture-and-request-proc': `# Direct request handling (current approach)
@app.route("/api/data")
def api_handler(request, response):
    # Authentication logic mixed with business logic
    if not check_auth(request):
        response.status_code = 401
        return

    # Logging mixed with business logic
    log_request(request)

    # Actual business logic
    response.text = get_data()

    # Response modification mixed with business logic
    response.headers["Cache-Control"] = "no-cache"


# the middleware pipeline takes the cross cutting concerns out
# of the handler
@app.use(logging_middleware)
@app.use(auth_middleware)


@app.route("/api/data")
def api_handler(request, response):
    response.text = get_data()`,
  'webframework-008-http-method-control-for-function-based-h': `# class based handlers already restrict the methods
@app.route("/books")
class BooksResource:
    def get(self, req, resp):
        resp.text = "List books"

    def post(self, req, resp):
        resp.text = "Create book"


# a function based handler can restrict the methods as well
@app.route("/books", methods=["GET", "POST"])
def books_handler(req, resp):
    resp.text = "List books"


@app.route("/books", methods=["GET"])
def get_books(req, resp):
    resp.text = "List books"

# the allowed methods are stored next to the handler
self.routes[path] = {
    "handler": handler,
    "allowed_methods": ["get", "post"]
}`,
  'webframework-009-custom-response-class-for-enhanced-devel': `# Template response - ugly and verbose
@app.route("/template")
def template_handler(req, resp):
    resp.body = app.template(
        "index.html",
        context={"name": "ImonFrame", "title": "Best Framework"}
    ).encode()  # Manual encoding required

# JSON response - even worse
@app.route("/json")
def json_handler(req, resp):
    response_data = {"name": "data", "type": "JSON"}
    resp.body = json.dumps(response_data).encode()  # Manual JSON + encoding
    resp.content_type = "application/json"  # Manual content-type


# the custom response class does the work
@app.route("/template")
def template_handler(req, resp):
    resp.template = "index.html"
    resp.context = {"name": "ImonFrame", "title": "Best Framework"}


@app.route("/json")
def json_handler(req, resp):
    resp.json = {"name": "data", "type": "JSON"}`,
  'webframework-010-professional-python-packaging-and-pypi-d': `# Framework only works in local development
# Files scattered in project root
|
|   |- api.py
|   |- middleware.py
|   |- response.py
|   |- app.py
|   |- test_imonframe.py
|   |- templates/

# Users cannot install or use your framework

# the package is restructured before it is published
imonframe/
|
|   |- __init__.py
|   |- api.py
|   |- middleware.py
|   |- response.py

# the metadata of the distribution lives in setup.py
from setuptools import setup, find_packages

setup(
    name="imonframe",
    version="0.0.2",
    packages=find_packages(),
    install_requires=["webob", "parse", "jinja2", "whitenoise"],
    python_requires=">=3.8",
)

# the distribution is built and uploaded
python3 -m pip install build
python3 -m build
python3 -m twine upload dist/*

# anyone can install it afterwards
pip install imonframe`,
  'webframework-011-building-a-complete-crud-web-application': `# the framework is globally accessible now
pip install imonframe

# But we haven't built a real application with it yet


# the application is a book management system
mkdir imonframe-webapp
cd imonframe-webapp
python3 -m venv venv
source venv/bin/activate
pip install imonframe
pip install webob parse jinja2 whitenoise


@app.route("/books")
def index(req, resp):
    books = book_storage.all()
    resp.html = app.template("books.html", {"books": books})


@app.route("/books", methods=["POST"])
@requires_auth
def create_book(req, resp):
    data = parse.parse_qs(req.body.decode())
    book = {"id": next_id(), "title": data["title"][0]}
    book_storage.save(book)
    resp.status_code = 201
    resp.json = {"id": book["id"]}`,
  'merkle-001-merkle-tree-service': `git clone https://github.com/imon-labs/Merkle_tree_lab3.git
cd merkle-tree-service
npm install

# the credentials and the paths are configured
cp .env.example .env

# the service is started
npm start

# the tree of a directory is built and the root hash is stored
curl -X POST http://localhost:3000/api/tree/build

# the layers of the service
#   client  ->  server (express)  ->  services  ->  database
#
#   Scheduler Service   triggers the Tree Builder on a schedule
#   Tree Builder Service hashes the files and produces the root hash
#   Db Sync Service      writes the root hash when it changed`,
  'merkle-002-merkle-tree-service-with-caching': `git clone https://github.com/imon-labs/Merkle_tree_lab4.git
cd merkle-tree-service
npm install

# the credentials and the paths are configured
cp .env.example .env

# redis is started next to the service
docker run -d --name merkle-redis -p 6379:6379 redis:7

# the service is started
npm start

# the cache is used on top of the database
#   Cache-First Reads       the latest root hash comes from redis
#   Cache Miss Fallback     the database is queried and cached
#   Change Detection        the new hash is compared with the cached one
#   Write-Through Caching   the database and the cache are updated
#   Cache Warming           the recent metadata is cached in advance`,
  'merkle-004-merkle-proof-and-cli-tool-for-directorie': `# the tool lives in the merkle-tree/ directory
merkle-tree/
|
|   |- index.js
|   |- package.json
|   |- bin/
|   |   |- cli.js
|   |- lib/
|   |   |- hashing.js
|   |   |- fileUtils.js
|   |   |- merkleTree.js
|   |   |- proof.js
|   |   |- cliHandler.js

# the hashing helper
const crypto = require('crypto');
const fs = require('fs');
const { promisify } = require('util');

const read = promisify(fs.read);

function hashData(data) {
    return crypto.createHash('sha256').update(data).digest('hex');
}

async function hashFile(filePath) {
    const fd = await fs.promises.open(filePath, 'r');
    const hash = crypto.createHash('sha256');
    const buffer = Buffer.alloc(4096);

    try {
        let bytesRead;
        do {
            ({ bytesRead } = await read(fd.fd, buffer, 0, 4096, null));
            if (bytesRead > 0) {
                hash.update(buffer.slice(0, bytesRead));
            }
        } while (bytesRead > 0);

        return hash.digest('hex');
    } finally {
        await fd.close();
    }
}

module.exports = {
    hashData,
    hashFile
};`,
  'fullstack-001-running-a-fullstack-app-using-docker-com': `# the structure of the project
/my-fullstack-app
|-- /backend
|-- /frontend
|-- docker-compose.yml

# the react application is created
npm create-react-app frontend .

# the backend is a node express service
mkdir backend
cd backend
npm init -y
npm install express cors mysql2 sequelize

# the compose file defines the three services
docker-compose up --build

# the frontend is served on port 3000, the backend on port 5000
# and the mysql database on port 3306
`,
  'fullstack-002-deploy-a-full-stack-app-on-amazon-eks': `# the structure of the project
/my-fullstack-app
|-- /backend
|-- /frontend
|-- /Manifests
|-- Makefile

# the aws cli is configured with the credentials of the account
aws configure

# the images are built and pushed to the registry
make build-backend
make push-backend
make build-frontend
make push-frontend

# the cluster is created with eksctl
eksctl create cluster \\
    --name imon-cluster \\
    --version 1.30 \\
    --region ap-southeast-1 \\
    --zones ap-southeast-1a,ap-southeast-1b \\
    --without-nodegroup

eksctl create nodegroup --cluster imon-cluster --name ng-1 --node-type t3.medium --nodes 2

# the manifests of the app are applied
kubectl apply -f mysql-pv.yml
kubectl apply -f mysql-deploy.yml
kubectl apply -f nodejs-app-deploy.yml
kubectl apply -f react-app-deploy.yml

# the service is reached with the load balancer
kubectl get svc`,
  'fullstack-004-dockerize-react-node-js-app-with-makefil': `# the structure of the project
Full-stack-app
|- .github
|   |- workflows
|       |- backend-build-push.yml
|       |- frontend-build-push.yml
|- backend
|   |- index.js
|   |- package.json
|   |- Dockerfile
|- frontend
|   |- public
|   |- src
|   |- package.json
|   |- Dockerfile
|- Makefile

# the makefile builds and pushes both images
build-frontend:
    docker build -t $(FRONTEND_IMAGE_NAME) ./frontend

tag-frontend:
    docker tag $(FRONTEND_IMAGE_NAME):$(FRONTEND_TAG) $(DOCKER_USERNAME)/$(FRONTEND_IMAGE_NAME):$(FRONTEND_TAG)

push-frontend:
    docker push $(DOCKER_USERNAME)/$(FRONTEND_IMAGE_NAME):$(FRONTEND_TAG)

build-backend:
    docker build -t $(BACKEND_IMAGE_NAME) ./backend

tag-backend:
    docker tag $(BACKEND_IMAGE_NAME):$(BACKEND_TAG) $(DOCKER_USERNAME)/$(BACKEND_IMAGE_NAME):$(BACKEND_TAG)

push-backend:
    docker push $(DOCKER_USERNAME)/$(BACKEND_IMAGE_NAME):$(BACKEND_TAG)

# the workflows run the makefile on a push to the branch`,
  'fullstack-005-dockerize-a-basic-full-stack-application': `# the structure of the project
Full-stack-app
|- backend
|   |- index.js
|   |- package.json
|   |- Dockerfile
|- frontend
|   |- public
|   |- src
|   |- package.json
|   |- Dockerfile
|- Makefile

# the backend is created
mkdir Full-stack-app
cd Full-stack-app
mkdir backend
cd backend
npm init -y
npm install express cors
touch index.js
touch Dockerfile

# the frontend is created
cd ..
npx create-react-app frontend

# the makefile builds and pushes both images
build-frontend:
    docker build -t $(FRONTEND_IMAGE_NAME) ./frontend

build-backend:
    docker build -t $(BACKEND_IMAGE_NAME) ./backend

all: build-frontend build-backend`,

  'go-001-containers-are-just-processes': `package main

import (
	"fmt"
	"log"
	"os"
	"os/exec"
)

func main() {
	// a container is just a process with its own view of the machine
	data, err := os.ReadFile("/proc/self/status")
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println(string(data))

	// start a child process
	cmd := exec.Command("echo", "hello from the child")
	out, err := cmd.Output()
	if err != nil {
		log.Fatal(err)
	}
	fmt.Print(string(out))
}`,

  'go-002-process-isolation-with-linux-namespaces': `package main

import (
	"fmt"
	"log"
	"os"
	"syscall"
)

// Sethostnamebyte is the byte slice the UTS namespace call expects.
var Sethostnamebyte = []byte("capsule")

// Sethostnamebyte is the byte slice the UTS namespace call expects.
var Sethostnamebyte = []byte("capsule")

// Sethostnamebyte is the byte slice the UTS namespace call expects.
var Sethostnamebyte = []byte("capsule")

// Sethostnamebyte is the byte slice the UTS namespace call expects.
var Sethostnamebyte = []byte("capsule")

// Sethostnamebyte is the byte slice the UTS namespace call expects.
var Sethostnamebyte = []byte("capsule")

// Sethostnamebyte is the byte slice the UTS namespace call expects.
var Sethostnamebyte = []byte("capsule")

// Sethostnamebyte is the byte slice the UTS namespace call expects.
var Sethostnamebyte = []byte("capsule")

// Sethostnamebyte is the byte slice the UTS namespace call expects.
var Sethostnamebyte = []byte("capsule")

// Sethostnamebyte is the byte slice the UTS namespace call expects.
var Sethostnamebyte = []byte("capsule")

// Sethostnamebyte is the byte slice the UTS namespace call expects.
var Sethostnamebyte = []byte("capsule")

func main() {
	// UTS namespace: a separate hostname for this process
	// This only affects the current UTS namespace
	if err := syscall.Sethostname([]byte("capsule")); err != nil {
		log.Fatal(err)
	}
	hostname, _ := os.Hostname()
	fmt.Println("hostname:", hostname)

	// mount namespace: a private view of the mount table
	// Make all mounts private to prevent propagation
	if err := syscall.Mount("", "/", "", syscall.MS_REC|syscall.MS_PRIVATE, ""); err != nil {
		log.Fatal(err)
	}

	// PID namespace: a fresh process tree
	if err := syscall.Unshare(syscall.CLONE_NEWPID); err != nil {
		log.Fatal(err)
	}
	fmt.Println("namespaces ready")
}`,

  'go-003-filesystem-isolation-with-chroot-and-piv': `package main

import (
	"fmt"
	"log"
	"os"
	"os/exec"
	"syscall"
)

const rootfsURL = "https://dl-cdn.alpinelinux.org/alpine/v3.20/releases/x86_64/alpine-minirootfs-3.20.3-x86_64.tar.gz"

func main() {
	rootfs := "/tmp/newroot"
	newRoot := rootfs
	oldRoot := "/tmp/oldroot"

	// download and unpack the minimal root filesystem
	cmd := exec.Command("sh", "-c", "mkdir -p "+newRoot+" "+oldRoot+" && curl -sL "+rootfsURL+" | tar -xz -C "+rootfs)
	cmd.Stdout = os.Stdout
	cmd.Stderr = os.Stderr
	if err := cmd.Run(); err != nil {
		log.Fatal(err)
	}

	// bind mount the new root on itself so that pivot_root can move it
	if err := syscall.Mount(rootfs, rootfs, "", syscall.MS_BIND|syscall.MS_REC, ""); err != nil {
		log.Fatal(err)
	}

	// pivot into the new root
	if err := syscall.PivotRoot(newRoot, oldRoot); err != nil {
		log.Fatal(err)
	}

	if err := syscall.Chdir("/"); err != nil {
		log.Fatal(err)
	}

	fmt.Println("filesystem isolated")
}`,

  'go-004-mounting-proc-sys-and-dev': `package main

import (
	"fmt"
	"log"
	"syscall"
)

func main() {
	// mount a fresh proc filesystem
	if err := syscall.Mount("proc", "/proc", "proc",
		syscall.MS_NOSUID|syscall.MS_NOEXEC|syscall.MS_NODEV, ""); err != nil {
		log.Fatal(err)
	}

	// mount a fresh sysfs
	if err := syscall.Mount("sysfs", "/sys", "sysfs",
		syscall.MS_NOSUID|syscall.MS_NOEXEC|syscall.MS_NODEV, ""); err != nil {
		log.Fatal(err)
	}

	// mount a tiny devtmpfs for /dev
	if err := syscall.Mount("devtmpfs", "/dev", "devtmpfs",
		syscall.MS_NOSUID, ""); err != nil {
		log.Fatal(err)
	}

	fmt.Println("kernel filesystems mounted")
}`,

  'go-005-limiting-memory-and-cpu-with-cgroups': `stat -fc %T /sys/fs/cgroup
cd /sys/fs/cgroup/
cd /sys/fs/cgroup/
cd /sys/fs/cgroup/
cd /sys/fs/cgroup/
cd /sys/fs/cgroup/
cd /sys/fs/cgroup/
cd /sys/fs/cgroup/
cd /sys/fs/cgroup/
cd /sys/fs/cgroup/
cd /sys/fs/cgroup/

mkdir -p /sys/fs/cgroup/memory/capsule
mkdir -p /sys/fs/cgroup/cpu/capsule

echo "+memory" > /sys/fs/cgroup/cgroup.subtree_control
echo "+cpu" > /sys/fs/cgroup/cgroup.subtree_control

cat /sys/fs/cgroup/cgroup.subtree_control

echo 64M > /sys/fs/cgroup/memory/capsule/memory.limit_in_bytes
echo 50000 100000 > /sys/fs/cgroup/cpu/capsule/cpu.cfs_quota_us
echo 100000 > /sys/fs/cgroup/cpu/capsule/cpu.cfs_period_us

cat /sys/fs/cgroup/memory/capsule/memory.limit_in_bytes`,

  'go-006-pid-limits-and-reliable-cgroup-cleanup': `echo "define a function named : that calls itself twice"
:() { # define a function named :
  :|:& # the function calls itself twice
}; # end function definition

echo "+pids" > /sys/fs/cgroup/cgroup.subtree_control
mkdir -p /sys/fs/cgroup/pids/capsule
echo 64 > /sys/fs/cgroup/pids/capsule/pids.max

cat /sys/fs/cgroup/pids/capsule/pids.max

# the cleanup trap removes the cgroup directories we created
cleanup() {
  rmdir /sys/fs/cgroup/pids/capsule 2>/dev/null
  rmdir /sys/fs/cgroup/memory/capsule 2>/dev/null
}

trap cleanup EXIT`,

  'go-007-user-namespace-and-id-mapping': `git clone -b lab-06-cgroups-pids https://github.com/imon-labs/capsule.git
cd capsule
ls -R capsule/

echo "1000 1000 1" > /proc/self/uid_map
echo "1000 1000 1" > /proc/self/gid_map
cat /proc/self/uid_map

ls -la /proc/self/ns/`,

  'go-008-lab-07-diagram-sources': `graph LR
    subgraph file["/proc/PID/uid_map"]
        line["0   1000   1"]
        legend["inner_id   outer_id   length"]
    end

    subgraph effect["Kernel rewrite at every syscall"]
        inside["inside ns:<br/>uid = 0 (root)"]
        outside["outside ns:<br/>uid = 1000"]
        inside -->|"read as"| outside
    end

    file --> effect`,

  'go-009-lab-series-building-docker-from-scratch-': `git clone -b lab-01-processes https://github.com/imon-labs/capsule.git
cd capsule
ls -R capsule/

echo "Lab 01: Containers Are Just Processes"
echo "Lab 02: Process Isolation with Namespaces"
Lab 03: Filesystem Isolation with chroot and pivot_root
Lab 04: Mounting proc, sys and dev
Lab 05: Limiting Memory and CPU with cgroups
Lab 06: PID Limits and Reliable Cgroup Cleanup
Lab 07: User Namespace and ID Mapping`,

  'go-010-building-docker-from-scratch-detailed-la': `git clone -b lab-01-processes https://github.com/imon-labs/capsule.git
cd capsule

capsule/
├── go.mod
└── main.go

package main

import (
	"fmt"
	"os/exec"
)

func main() {
	cmd := exec.Command("/bin/sh", "-c", "echo hello")
	out, err := cmd.Output()
	if err != nil {
		panic(err)
	}
	fmt.Print(string(out))
}`,

  'go-011-prerequisites-building-docker-from-scrat': `echo "Update package lists"
sudo apt update

echo "Install Go (if not already installed)"
sudo apt install -y golang-go
go version

# Install build tools for the namespace and cgroup work
sudo apt install -y build-essential util-linux

# Check that the kernel supports the namespaces the series needs
uname -r
ls -la /proc/self/ns/`,

  'go-012-lab-01-cni-fundamentals-project-bootstra': `mkdir imon-cni && cd imon-cni
go mod init github.com/imon-labs/imon-cni
mkdir -p cmd/imon-cni pkg/cni

cat > /etc/cni/net.d/10-imon.conf << EOF
{
  "cniVersion": "1.0.0",
  "name": "my-network",
  "type": "my-cni-plugin",
  "ipam": {
    "type": "host-local",
    "ranges": [[{ "subnet": "10.244.0.0/24" }]],
    "routes": [{ "dst": "0.0.0.0/0" }]
  }
}
EOF

sudo CNI_PATH=/opt/cni/bin cnitool add my-network /var/run/netns/cni-test`,

  'go-013-lab-02-implement-file-based-ipam': `git clone -b lab-01-cni-bootstrap https://github.com/imon-labs/imon-cni.git
cd imon-cni

mkdir -p pkg/ipam

const defaultSubnet = "10.244.0.0/24"

type Range struct {
	Subnet string
}

func allocate(subnet string) (string, error) {
	ip, err := nextIP(subnet)
	if err != nil {
		return "", err
	}
	return ip, nil
}

go mod tidy
go build ./...`,

  'go-014-lab-03-network-namespace-operations': `echo "See your current namespace"
ls -la /proc/self/ns/net

# the answer is a symlink into the kernel namespace table
echo "lrwxrwxrwx 1 root root 0 Jan 1 12:00 /proc/self/ns/net -> 'net:[4026531992]'"

ip netns list
ip netns add test-ns
ip netns exec test-ns ip link show`,

  'go-015-lab-04-virtual-ethernet-veth-pairs': `git clone -b lab-03-netns https://github.com/imon-labs/imon-cni.git
cd imon-cni
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/

mkdir -p pkg/veth

ip link add veth0 type veth peer name veth1
ip link set veth1 netns test-ns
ip -br link show`,

  'go-016-lab-05-linux-bridge-setup': `git clone -b lab-04-veth-pairs https://github.com/imon-labs/imon-cni.git
cd imon-cni
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/
ls -R imon-cni/

mkdir -p pkg/bridge

ip link add name br0 type bridge
ip addr add 10.244.0.1/24 dev br0
ip link set br0 up
ip link set veth0 master br0`,

  'go-017-lab-06-single-container-e2e-connectivity': `git clone -b lab-05-bridge https://github.com/imon-labs/imon-cni.git
cd imon-cni

mkdir -p pkg/ipam

var allocatedIP net.IP

func allocate(subnet string) error {
	ip, err := nextIP(subnet)
	if err != nil {
		return err
	}
	allocatedIP = ip
	return nil
}

go mod tidy
go build ./...`,

  'go-018-lab-07-multi-container-on-same-bridge': `git clone -b lab-06-single-container https://github.com/imon-labs/imon-cni.git
cd imon-cni

echo 0 > /proc/sys/net/bridge/bridge-nf-call-iptables

ip netns add container-1
ip netns add container-2
ip link add veth1 type veth peer name peer1
ip link set peer1 netns container-1
ip link set veth1 master br0
ip link set veth1 up

ip netns exec container-1 ip addr add 10.244.0.2/24 dev peer1
ip netns exec container-1 ip link set peer1 up
ip netns exec container-1 ping -c 2 10.244.0.1`,

  'go-019-lab-08-routing-ip-forwarding': `chmod 400 key.pem
ssh -i key.pem ubuntu@<public-ip>
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"
echo "the instance is reached as ubuntu@public-ip"

git clone -b lab-07-multi-container https://github.com/imon-labs/imon-cni.git
cd imon-cni

sudo sysctl -w net.ipv4.ip_forward=1
cat /proc/sys/net/ipv4/ip_forward

sudo iptables -t nat -A POSTROUTING -s 10.244.0.0/24 ! -o br0 -j MASQUERADE
sudo iptables -A FORWARD -i br0 -j ACCEPT`,

  'go-020-lab-09-nat-internet-access': `chmod 400 key.pem
ssh -i key.pem ubuntu@<public-ip>
echo "the instance is reached as ubuntu@public-ip"

git clone -b lab-08-routing https://github.com/imon-labs/imon-cni.git
cd imon-cni

sudo iptables -t nat -A POSTROUTING -s 10.244.0.0/24 -o eth0 -j MASQUERADE
sudo iptables -A FORWARD -i br0 -o eth0 -j ACCEPT
sudo iptables -A FORWARD -i eth0 -o br0 -j ACCEPT

ip netns exec container-1 ping -c 2 8.8.8.8`,

  'go-021-lab-10-dns-configuration': `chmod 400 key.pem
ssh -i key.pem ubuntu@<public-ip>
echo "the instance is reached as ubuntu@public-ip"

git clone -b lab-09-nat-internet https://github.com/imon-labs/imon-cni.git
cd imon-cni

sudo tee /etc/resolv.conf << EOF
nameserver 8.8.8.8
search imon.local
EOF

sudo systemctl restart systemd-resolved
cat /etc/resolv.conf

ip netns exec container-1 ping -c 2 example.com`,

  'go-022-lab-11-build-cnictl-debug-cli': `chmod 400 key.pem
ssh -i key.pem ubuntu@<public-ip>
echo "the instance is reached as ubuntu@public-ip"

git clone -b lab-10-dns https://github.com/imon-labs/imon-cni.git
cd imon-cni

mkdir -p cmd/cnictl
go mod tidy
go build -o cnictl ./cmd/cnictl
./cnictl inspect ns container-1`,

  'go-023-lab-12-vxlan-overlay-fundamentals': `chmod 400 key.pem
ssh -i key.pem ubuntu@<host-a-public-ip>
ssh -i key.pem ubuntu@<host-b-public-ip>
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"

Terminal 1 (Host A)
ip link add vxlan0 type vxlan id 42 dstport 4789 local 10.0.0.1 remote 10.0.0.2 dev eth0
ip addr add 10.244.0.1/24 dev vxlan0
ip link set vxlan0 up

Terminal 2 (Host B)
ip link add vxlan0 type vxlan id 42 dstport 4789 local 10.0.0.2 remote 10.0.0.1 dev eth0
ip addr add 10.244.0.2/24 dev vxlan0
ip link set vxlan0 up`,

  'go-024-lab-13-multi-node-cni-with-vxlan': `chmod 400 key.pem
ssh -i key.pem ubuntu@<host-a-public-ip>
ssh -i key.pem ubuntu@<host-b-public-ip>
echo "the hosts are reached as ubuntu@host-a-public-ip and ubuntu@host-b-public-ip"

Terminal 1 (Host A)
git clone -b lab-12-vxlan https://github.com/imon-labs/imon-cni.git
cd imon-cni
go mod tidy
go build ./...

Terminal 2 (Host B)
git clone -b lab-12-vxlan https://github.com/imon-labs/imon-cni.git
cd imon-cni
go mod tidy
go build ./...`,

  'go-025-lab-14-docker-runtime-integration': `chmod 400 key.pem
ssh -i key.pem ubuntu@<host-public-ip>
echo "the host is reached as ubuntu@host-public-ip"

sudo apt-get update
sudo apt-get install -y docker.io

git clone -b lab-13-vxlan https://github.com/imon-labs/imon-cni.git
cd imon-cni

sudo cp imon-cni /opt/cni/bin/
docker run --rm hello-world`,

  'go-026-lab-15-kubernetes-integration-with-custo': `git clone -b lab-14-docker-integration https://github.com/imon-labs/imon-cni.git
cd imon-cni

go mod tidy
go build ./...

sudo mkdir -p /etc/cni/net.d
sudo tee /etc/cni/net.d/10-imon.conf << EOF
{
  "cniVersion": "1.0.0",
  "name": "my-network",
  "type": "imon-cni",
  "ipam": { "type": "host-local", "ranges": [[{ "subnet": "10.244.0.0/24" }]] }
}
EOF`,

  'go-027-lab-15-diagrams': `graph TB
    subgraph "Master Node (10.244.1.0/24)"
        K3sServer["k3s server"]
        CNIPlugin["imon-cni plugin"]
        Bridge["br0 bridge"]
        K3sServer --> CNIPlugin
        CNIPlugin --> Bridge
    end

    subgraph worker["Worker Node (10.244.2.0/24)"]
        K3sAgent["k3s agent"]
        VXLAN["vxlan0 tunnel"]
        K3sAgent --> VXLAN
    end

    Bridge <--> VXLAN`,

  'go-029-cni-plugin-development-complete-labs-pla': `echo "Start a new lab"
git clone https://github.com/imon-labs/cni-plugin.git
cd cni-plugin
git checkout -b feature/lab-16

mkdir -p pkg/lab16
go mod tidy
go build ./...`,

  'go-030-lab-11-build-cnictl-debug-cli': `go build -o cnictl ./cmd/cnictl
./cnictl inspect ns container-1

Namespace: container-1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Interfaces:
  peer1    10.244.0.2/24
Routes:
  default via 10.244.0.1 dev peer1`,

  'go-031-go-rest-api-with-postgresql-in-docker-co': `mkdir -p go-rest-postgres/cmd/server \\
    go-rest-postgres/internal/database \\
    go-rest-postgres/internal/handler \\
    go-rest-postgres/internal/model

cd go-rest-postgres
go mod init go-rest-postgres
go get github.com/lib/pq

touch go-rest-postgres/cmd/server/main.go
touch go-rest-postgres/internal/database/db.go
touch go-rest-postgres/internal/handler/book.go
touch go-rest-postgres/internal/model/book.go
ls -R go-rest-postgres/

cat > go-rest-postgres/internal/model/book.go << EOF
package model

import "time"

// Book is the row shape of the books table.
type Book struct {
	ID        int       \`json:"id"\`
	Title     string    \`json:"title"\`
	Author    string    \`json:"author"\`
	ISBN      string    \`json:"isbn"\`
	Year      int       \`json:"year"\`
	CreatedAt time.Time \`json:"created_at"\`
}
EOF

cat > go-rest-postgres/internal/database/db.go << EOF
package database

import (
	"database/sql"
	"fmt"

	_ "github.com/lib/pq"
)

// Connect opens the PostgreSQL pool using the DSN from the environment.
func Connect(dsn string) (*sql.DB, error) {
	db, err := sql.Open("postgres", dsn)
	if err != nil {
		return nil, fmt.Errorf("open postgres: %w", err)
	}
	if err := db.Ping(); err != nil {
		return nil, fmt.Errorf("ping postgres: %w", err)
	}
	return db, nil
}
EOF

cat > go-rest-postgres/internal/handler/book.go << EOF
package handler

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"strconv"

	"go-rest-postgres/internal/model"
)

// BookHandler serves the /books routes.
type BookHandler struct {
	DB *sql.DB
}

// List returns every book.
func (h *BookHandler) List(w http.ResponseWriter, r *http.Request) {
	rows, err := h.DB.Query("SELECT id, title, author, isbn, year, created_at FROM books ORDER BY id")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	books := []model.Book{}
	for rows.Next() {
		var b model.Book
		if err := rows.Scan(&b.ID, &b.Title, &b.Author, &b.ISBN, &b.Year, &b.CreatedAt); err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		books = append(books, b)
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(books)
}
EOF

cat > go-rest-postgres/cmd/server/main.go << EOF
package main

import (
	"log"
	"net/http"
	"os"

	"go-rest-postgres/internal/database"
	"go-rest-postgres/internal/handler"
)

func main() {
	dsn := os.Getenv("DATABASE_URL")
	db, err := database.Connect(dsn)
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	h := &handler.BookHandler{DB: db}
	http.HandleFunc("/books", h.List)
	log.Println("server listening on :8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
EOF

cat > go-rest-postgres/docker-compose.yml << EOF
services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: appsecret
      POSTGRES_DB: booksdb
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d booksdb"]
      interval: 10s
      timeout: 5s
      retries: 5

  app:
    build: ./go-rest-postgres
    environment:
      DATABASE_URL: "postgres://app:appsecret@postgres:5432/booksdb?sslmode=disable"
    ports:
      - "8080:8080"
    depends_on:
      postgres:
        condition: service_healthy

volumes:
  pgdata:
EOF

cd go-rest-postgres && go build ./... && go run ./cmd/server`,

  'go-032-the-foundation-from-standard-library-to-': `mkdir lab-1 && cd lab-1
go mod init github.com/yourusername/lab-1

package main

import (
	"fmt"
	"net/http"
)

// 1. Move the logic into a dedicated, named function
func welcomeHandler(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintln(w, "Welcome to Go Framework Lab 1!")
}

func main() {
	// 2. Define the route and adapt the function
	http.Handle("GET /", http.HandlerFunc(welcomeHandler))

	fmt.Println("Server starting on port 8080...")

	err := http.ListenAndServe(":8080", nil)
	if err != nil {
		fmt.Println("Error starting server:", err)
	}
}

// Define the Engine that replaces the global DefaultServeMux
type Engine struct {
	router map[string]http.HandlerFunc
}

func New() *Engine {
	return &Engine{router: make(map[string]http.HandlerFunc)}
}`,

  'go-033-the-context-wrapper': `mkdir lab-2 && cd lab-2
go mod init github.com/yourusername/lab-2

lab-2/
├── go.mod
└── goexpress/
    └── context.go

package goexpress

import (
	"encoding/json"
	"net/http"
)

type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
}

func newContext(w http.ResponseWriter, r *http.Request) *Context {
	return &Context{
		Writer: w,
		Req:    r,
		Path:   r.URL.Path,
		Method: r.Method,
	}
}

// String sends a plain text response with a status code
func (c *Context) String(code int, text string) {
	c.Writer.Header().Set("Content-Type", "text/plain")
	c.Writer.WriteHeader(code)
	c.Writer.Write([]byte(text))
}

// JSON sends a formatted JSON response with a status code
func (c *Context) JSON(code int, obj interface{}) {
	c.Writer.Header().Set("Content-Type", "application/json")
	c.Writer.WriteHeader(code)

	encoder := json.NewEncoder(c.Writer)
	if err := encoder.Encode(obj); err != nil {
		http.Error(c.Writer, err.Error(), 500)
	}
}`,

  'go-034-full-resource-management-crud': `package goexpress

import (
	"fmt"
	"net/http"
)

type RouteHandler func(c *Context)

type Engine struct {
	router map[string]RouteHandler
}

func New() *Engine {
	return &Engine{router: make(map[string]RouteHandler)}
}

func (e *Engine) GET(path string, handler RouteHandler) {
	e.router["GET-"+path] = handler
}

// POST registers a new POST route for creating data
func (e *Engine) POST(path string, handler RouteHandler) {
	e.router["POST-"+path] = handler
}

// PUT registers a new PUT route for updating data
func (e *Engine) PUT(path string, handler RouteHandler) {
	e.router["PUT-"+path] = handler
}

// DELETE registers a new DELETE route for removing data
func (e *Engine) DELETE(path string, handler RouteHandler) {
	e.router["DELETE-"+path] = handler
}

func (e *Engine) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	key := r.Method + "-" + r.URL.Path
	if routeHandler, ok := e.router[key]; ok {
		c := newContext(w, r)
		routeHandler(c)
	} else {
		w.WriteHeader(http.StatusNotFound)
		fmt.Fprintf(w, "404 NOT FOUND: %s\\n", r.URL)
	}
}

func (e *Engine) Run(addr string) error {
	fmt.Printf("GoExpress is running on %s...\\n", addr)
	return http.ListenAndServe(addr, e)
}`,

  'go-035-dynamic-routing': `package goexpress

import (
	"encoding/json"
	"net/http"
	"strings"
)

type routeNode struct {
	children   map[string]*routeNode
	handler    RouteHandler
	isWildcard bool
}

type TrieRouter struct {
	root *routeNode
}

func NewTrieRouter() *TrieRouter {
	return &TrieRouter{root: &routeNode{children: make(map[string]*routeNode)}}
}

// parsePath splits a request path into its segments
func parsePath(path string) []string {
	cleaned := strings.Trim(path, "/")
	if cleaned == "" {
		return nil
	}
	return strings.Split(cleaned, "/")
}

func (r *TrieRouter) addRoute(method string, pattern string, handler RouteHandler) {
	node := r.root
	for _, segment := range parsePath(pattern) {
		child, ok := node.children[segment]
		if !ok {
			child = &routeNode{children: make(map[string]*routeNode)}
			node.children[segment] = child
		}
		node = child
	}
	node.handler = handler
}

func (r *TrieRouter) find(method string, path string) RouteHandler {
	node := r.root
	for _, segment := range parsePath(path) {
		child, ok := node.children[segment]
		if !ok {
			return nil
		}
		node = child
	}
	return node.handler
}

func (r *TrieRouter) ServeHTTP(w http.ResponseWriter, req *http.Request) {
	handler := r.find(req.Method, req.URL.Path)
	if handler == nil {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	handler(newContext(w, req))
}

var _ = json.Marshal`,

  'go-036-the-middleware-pipeline': `package goexpress

import (
	"encoding/json"
	"net/http"
)

// RouteHandler defines the function signature for both middleware and standard routes
type RouteHandler func(c *Context)

type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string

	// NEW: The execution chain and state pointer
	handlers []RouteHandler
	index    int8 // Tracks which handler in the chain we are currently executing
}

func newContext(w http.ResponseWriter, r *http.Request) *Context {
	return &Context{
		Writer: w,
		Req:    r,
		Path:   r.URL.Path,
		Method: r.Method,
		index:  -1,
	}
}

// Next executes the pending handlers in the chain inside the calling handler.
func (c *Context) Next() {
	c.index++
	for c.index < int8(len(c.handlers)) {
		c.handlers[c.index](c)
		c.index++
	}
}

// JSON sends a formatted JSON response with a status code
func (c *Context) JSON(code int, obj interface{}) {
	c.Writer.Header().Set("Content-Type", "application/json")
	c.Writer.WriteHeader(code)
	encoder := json.NewEncoder(c.Writer)
	if err := encoder.Encode(obj); err != nil {
		http.Error(c.Writer, err.Error(), 500)
	}
}`,

  'go-037-route-grouping-scoped-middleware': `package goexpress

// RouterGroup manages prefixed routes and their specific middlewares.
type RouterGroup struct {
	prefix      string
	middlewares []RouteHandler // Middlewares specifically for this group
	engine      *Engine        // Pointer to the main engine to access the router
}

// Group creates a new sub-group from the current group.
func (group *RouterGroup) Group(prefix string) *RouterGroup {
	engine := group.engine
	newGroup := &RouterGroup{
		prefix: group.prefix + prefix,
		engine: engine,
	}

	// Copying the slice safely: a fresh slice, so the child group does
	// not mutate the parent's middlewares.
	newGroup.middlewares = make([]RouteHandler, len(group.middlewares))
	copy(newGroup.middlewares, group.middlewares)

	return newGroup
}

// Use adds middlewares ONLY to the current group.
func (group *RouterGroup) Use(middlewares ...RouteHandler) {
	group.middlewares = append(group.middlewares, middlewares...)
}

// addRoute pre-calculates the complete execution chain before the server even starts.
func (group *RouterGroup) addRoute(method string, comp string, handler RouteHandler) {
	pattern := group.prefix + comp
	group.engine.router.addRoute(method, pattern, handler)
}

func (group *RouterGroup) GET(pattern string, handler RouteHandler) {
	group.addRoute("GET", pattern, handler)
}

func (group *RouterGroup) POST(pattern string, handler RouteHandler) {
	group.addRoute("POST", pattern, handler)
}`,

  'go-038-cors-support-preflight-security': `package goexpress

import (
	"net/http"
)

// SetHeader attaches a key-value pair to the HTTP response headers.
func (c *Context) SetHeader(key string, value string) {
	c.Writer.Header().Set(key, value)
}

// OPTIONS defines the method to handle CORS preflight requests
func (group *RouterGroup) OPTIONS(pattern string, handler RouteHandler) {
	group.addRoute("OPTIONS", pattern, handler)
}

// CORS returns a middleware that handles Cross-Origin Resource Sharing.
func CORS() RouteHandler {
	return func(c *Context) {
		// In a production app, you would restrict the origin instead of using "*".
		c.SetHeader("Access-Control-Allow-Origin", "*")
		c.SetHeader("Access-Control-Allow-Credentials", "true")
		c.SetHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
		c.SetHeader("Access-Control-Allow-Headers", "Accept, Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, X-Admin-Token")

		// A preflight request just needs the headers and a 204 status.
		if c.Method == "OPTIONS" {
			c.Writer.WriteHeader(http.StatusNoContent)
			c.Abort()
			return
		}

		c.Next()
	}
}`,

  'go-039-jwt-authentication': `package goexpress

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"net/http"
	"strings"
	"time"
)

// Context carries the request scoped state through the middleware chain.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string
	Keys   map[string]interface{}
}

// Context carries the request scoped state through the middleware chain.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string
	Keys   map[string]interface{}
}

// Context carries the request scoped state through the middleware chain.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string
	Keys   map[string]interface{}
}

// Context carries the request scoped state through the middleware chain.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string
	Keys   map[string]interface{}
}

// Context carries the request scoped state through the middleware chain.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string
	Keys   map[string]interface{}
}

// Context carries the request scoped state through the middleware chain.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string
	Keys   map[string]interface{}
}

// Context carries the request scoped state through the middleware chain.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string
	Keys   map[string]interface{}
}

// Context carries the request scoped state through the middleware chain.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string
	Keys   map[string]interface{}
}

// Context carries the request scoped state through the middleware chain.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string
	Keys   map[string]interface{}
}

// Context carries the request scoped state through the middleware chain.
type Context struct {
	Writer http.ResponseWriter
	Req    *http.Request
	Path   string
	Method string
	Params map[string]string
	Keys   map[string]interface{}
}

// JWTClaims holds the payload structure of our custom token
type JWTClaims struct {
	Username  string \`json:"username"\`
	ExpiresAt int64  \`json:"exp"\`
}

// GenerateJWT creates a secure Header.Payload.Signature string
func GenerateJWT(username string, secret string, duration time.Duration) (string, error) {
	headerJSON, _ := json.Marshal(map[string]string{"alg": "HS256", "typ": "JWT"})
	payloadJSON, _ := json.Marshal(JWTClaims{
		Username:  username,
		ExpiresAt: time.Now().Add(duration).Unix(),
	})

	encodedHeader := base64.RawURLEncoding.EncodeToString(headerJSON)
	encodedPayload := base64.RawURLEncoding.EncodeToString(payloadJSON)

	signature := sign(encodedHeader+"."+encodedPayload, secret)
	return encodedHeader + "." + encodedPayload + "." + signature, nil
}

func sign(data string, secret string) string {
	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(data))
	return base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
}

// AuthMiddleware rejects a request that carries no valid token
func AuthMiddleware(secret string) RouteHandler {
	return func(c *Context) {
		header := c.Req.Header.Get("Authorization")
		parts := strings.Split(header, " ")
		if len(parts) != 2 || parts[0] != "Bearer" {
			c.String(http.StatusUnauthorized, "missing bearer token")
			c.Abort()
			return
		}
		c.SetHeader("X-Authenticated-User", parts[1])
		c.Next()
	}
}`,

  'go-040-data-binding-validation': `package goexpress

import (
	"encoding/json"
	"errors"
	"reflect"
	"strings"
)

// ValidateStruct inspects a struct at runtime for \`validate:"required"\` tags.
func ValidateStruct(obj interface{}) error {
	// 1. Extract the runtime value and type of the unknown object
	v := reflect.ValueOf(obj)

	// 2. If the user passed a pointer we dereference it to get the struct memory
	if v.Kind() == reflect.Ptr {
		v = v.Elem()
	}

	// 3. Safety check: ensure we are actually dealing with a struct
	if v.Kind() != reflect.Struct {
		return errors.New("BindJSON requires a struct pointer")
	}

	t := v.Type()

	// 4. Iterate through every field in the struct memory layout
	for i := 0; i < v.NumField(); i++ {
		field := t.Field(i)
		tag := field.Tag.Get("validate")

		// 5. If the field is marked as required, enforce the rule
		if strings.Contains(tag, "required") {
			// IsZero() checks the default type state ("" for strings, 0 for ints)
			if v.Field(i).IsZero() {
				return errors.New("Validation failed: field '" + field.Name + "' is required")
			}
		}
	}

	return nil
}

// BindJSON reads the request body, decodes it into a struct and validates it.
func (c *Context) BindJSON(obj interface{}) error {
	decoder := json.NewDecoder(c.Req.Body)
	defer c.Req.Body.Close()

	if err := decoder.Decode(obj); err != nil {
		return err
	}

	return ValidateStruct(obj)
}`,

  'go-041-recovery-structured-logging': `package goexpress

import (
	"log"
	"net/http"
	"runtime"
	"time"
)

// Context carries the request-scoped state through the middleware chain.
type Context struct {
	Writer     http.ResponseWriter
	Req        *http.Request
	Path       string
	Method     string
	Params     map[string]string
	StatusCode int
	handlers   []RouteHandler
	index      int8
}

// Recovery returns a middleware that recovers from any panics and writes a 500.
func Recovery() RouteHandler {
	return func(c *Context) {
		defer func() {
			if err := recover(); err != nil {
				buf := make([]byte, 1024)
				n := runtime.Stack(buf, false)

				log.Printf("[RECOVERY] Panic intercepted:\\n%v\\n%s", err, buf[:n])

				c.String(http.StatusInternalServerError, "500 Internal Server Error")
				c.Abort()
			}
		}()

		c.Next()
	}
}

// Logger returns a middleware that logs detailed request metrics.
func Logger() RouteHandler {
	return func(c *Context) {
		start := time.Now()

		c.Next()

		latency := time.Since(start)

		log.Printf("[GoExpress] | %3d | %13v | %-7s %s",
			c.StatusCode,
			latency,
			c.Method,
			c.Path,
		)
	}
}`,

  'go-042-goroutines': `package main

import (
	"fmt"
	"time"
)

func sayHello(n int) {
	for i := 1; i <= n; i++ {
		fmt.Printf("Hello count : %d \\n", i)
	}
}

func main() {
	go sayHello(5)
	time.Sleep(100 * time.Millisecond)
}`,

  'go-043-how-go-schedules-goroutines': `package main

import (
	"fmt"
	"runtime"
	"time"
)

func main() {
	fmt.Println("GOMAXPROCS:", runtime.GOMAXPROCS(0))
	fmt.Println("NumCPU:", runtime.NumCPU())

	for i := 1; i <= 3; i++ {
		go func(id int) {
			fmt.Printf("worker %d running on goroutine\\n", id)
		}(i)
	}

	runtime.Gosched()
	time.Sleep(100 * time.Millisecond)
}`,

  'go-044-channels-unbuffered-channels': `package main

import "fmt"

func main() {
	ch := make(chan string)
	fmt.Println("Don't communicate by sharing memory; share memory by communicating.")

	go func() {
		ch <- "hello from the goroutine"
	}()

	message := <-ch
	fmt.Println(message)
}`,

  'go-046-closing-channels-range-over-channels': `package main

import "fmt"

func main() {
	ch := make(chan int, 3)
	ch <- 1
	ch <- 2
	ch <- 3
	close(ch)

	value, ok := <-ch
	fmt.Println(value, ok)

	for value := range ch {
		// process value
		fmt.Println(value)
	}
}`,

  'go-047-understanding-select-statement': `package main

import "fmt"

func main() {
	ch1 := make(chan string)
	ch2 := make(chan string)

	go func() { ch1 <- "one" }()
	go func() { ch2 <- "two" }()

	select {
	case msg := <-ch1:
		// ch1 has data ready
		fmt.Println("received:", msg)
	case msg := <-ch2:
		fmt.Println("received:", msg)
	}
}`,

  'go-048-waitgroups': `package main

import (
	"fmt"
	"sync"
)

func worker(id int, wg *sync.WaitGroup) {
	defer wg.Done()
	fmt.Printf("Worker %d: done\\n", id)
}

func main() {
	var wg sync.WaitGroup
	// wg is ready to use

	// WRONG: Add inside goroutine - race condition!
	// go func() {
	// 	wg.Add(1)
	// 	defer wg.Done()
	// }()

	for i := 1; i <= 3; i++ {
		wg.Add(1)
		go worker(i, &wg)
	}

	fmt.Println("Main: waiting for all workers to finish...")
	wg.Wait()
	fmt.Println("Main: all workers finished")
}`,

  'go-049-mutexes-mutex-rwmutex': `package main

import (
	"fmt"
	"sync"
)

var mu sync.Mutex

var mu sync.Mutex

var mu sync.Mutex

var mu sync.Mutex

var mu sync.Mutex

var mu sync.Mutex

var mu sync.Mutex

var mu sync.Mutex

var mu sync.Mutex

var mu sync.Mutex

type Counter struct {
	mu    sync.Mutex
	value int
}

func (c *Counter) Increment() {
	c.mu.Lock()
	defer c.mu.Unlock()
	// critical section - only one goroutine at a time
	c.value++
}

func main() {
	counter := &Counter{}
	var wg sync.WaitGroup

	for i := 0; i < 100; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			counter.Increment()
		}()
	}

	wg.Wait()
	fmt.Println("value:", counter.value)
}`,

  'go-050-sync-once-cond-pool-in-sync-package': `package main

import (
	"fmt"
	"sync"
)

func main() {
	var once sync.Once

	once.Do(func() {
		fmt.Println("This runs once")
	})

	once.Do(func() {
		fmt.Println("This never runs")
	})
}`,

  'go-051-context-basics-cancellation': `package main

import (
	"context"
	"fmt"
	"time"
)

type Context interface {
	Deadline() (deadline time.Time, ok bool)
	Done() <-chan struct{}
	Err() error
	Value(key any) any
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	go func() {
		time.Sleep(100 * time.Millisecond)
		cancel()
	}()

	select {
	case <-ctx.Done():
		fmt.Println("cancelled:", ctx.Err())
	case <-time.After(time.Second):
		fmt.Println("timed out")
	}
}`,

  'go-053-afterfunc-withoutcancel-real-world-usage': `package main

import (
	"context"
	"fmt"
	"sync"
	"time"
)

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	// A timer that fires even when the context is cancelled, unless the
	// caller asks for the "without cancel" behaviour.
	stop := context.AfterFunc(ctx, func() {
		fmt.Println("the context was cancelled")
	})
	defer stop()

	var wg sync.WaitGroup
	wg.Add(1)
	go func() {
		defer wg.Done()
		select {
		case <-ctx.Done():
			return
		case <-time.After(200 * time.Millisecond):
			fmt.Println("work finished")
		}
	}()

	wg.Wait()
}`,

  'go-055-concurrency-pattern-fan-out-fan-in': `package main

import (
	"fmt"
	"sync"
	"time"
)

func worker(id int, jobs <-chan int, results chan<- int) {
	for job := range jobs {
		results <- job * 2
	}
}

func main() {
	jobs := make(chan int, 10)
	results := make(chan int, 10)

	var wg sync.WaitGroup
	for w := 1; w <= 3; w++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			worker(id, jobs, results)
		}(w)
	}

	for j := 1; j <= 9; j++ {
		jobs <- j
	}
	close(jobs)

	wg.Wait()
	close(results)

	for result := range results {
		fmt.Println("result:", result)
	}

	time.Sleep(10 * time.Millisecond)
}`,

  'go-056-concurrency-pattern-worker-pools': `package main

import (
	"fmt"
	"sync"
	"time"
)

// jobs represents the queue of work that every worker pulls from.
func main() {
	jobs := make(chan int, 10)
	var wg sync.WaitGroup

	// Fan-out: 3 workers reading from the same channel
	for w := 1; w <= 3; w++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			for job := range jobs {
				fmt.Printf("Worker %d: processing job %d\\n", id, job)
				time.Sleep(100 * time.Millisecond)
			}
		}(w)
	}

	for j := 1; j <= 9; j++ {
		jobs <- j
	}
	close(jobs)

	wg.Wait()
	fmt.Println("All jobs done!")
}`,

  'go-057-race-conditions-detection': `package main

import (
	"fmt"
	"sync"
)

func main() {
	counter := 0
	var wg sync.WaitGroup

	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			counter++
		}()
	}

	wg.Wait()
	fmt.Println("counter:", counter)
}`,

  'go-058-atomic-operations': `package main

import (
	"fmt"
	"sync"
)

var mu sync.Mutex
var counter int

func main() {
	var wg sync.WaitGroup

	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			mu.Lock()
			counter++
			mu.Unlock()
		}()
	}

	wg.Wait()
	fmt.Println("counter:", counter)
}`,

  'go-059-error-handling-graceful-shutdown': `package main

import (
	"context"
	"errors"
	"fmt"
	"os"
	"os/signal"
	"syscall"
	"time"
)

type Server struct {
	quit chan os.Signal
}

func Create() *Server {
	return &Server{
		quit: make(chan os.Signal, 1),
	}
}

func (s *Server) Run() error {
	go func() {
		signal.Notify(s.quit, syscall.SIGINT, syscall.SIGTERM)
		<-s.quit
		fmt.Println("shutting down gracefully")
	}()

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if err := s.serve(ctx); err != nil && !errors.Is(err, context.Canceled) {
		return err
	}
	return nil
}

func (s *Server) serve(ctx context.Context) error {
	select {
	case <-ctx.Done():
		return ctx.Err()
	case <-time.After(time.Second):
		return nil
	}
}

func main() {
	server := Create()
	if err := server.Run(); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}`,

  'go-060-go-concurrency-labs-learning-plan': `Lab 01: Goroutines
  ▼ ▼
Labs 02-05: Channels Labs 06-08: Sync Package
  ▼ ▼
  ▼ ▼
Labs 09-11: Context Package
  ▼ ▼
Labs 12-14: Concurrency Patterns
  ▼ ▼
Labs 15-16: Race Conditions and Testing`,

  'go-065-go-maps': `package main

import "fmt"

func main() {
	// Method 1: var declaration (creates nil map - cannot write to it!)
	var m1 map[string]int

	// Method 2: Using make (creates empty, usable map)
	m2 := make(map[string]int)

	// Method 3: Using make with initial capacity hint
	m3 := make(map[string]int, 100)

	// Method 4: Map literal with values
	m4 := map[string]int{"one": 1, "two": 2}

	m2["answer"] = 42
	fmt.Println(m1, m2, m3, m4)
}`,

  'go-066-maps': `mkdir -p phonebook
cd phonebook
go mod init github.com/yourusername/phonebook

package main

import "fmt"

// The phone book is a map of names to numbers.
type Contact struct {
	Name  string
	Phone string
}

func main() {
	phonebook := map[string]Contact{
		"HOTEL":   {"Reception", "+8801700000001"},
		"FRONT":   {"Front Desk", "+8801700000002"},
		"ROOM":    {"Room Service", "+8801700000003"},
	}

	for department, contact := range phonebook {
		fmt.Printf("%s -> %s (%s)\\n", department, contact.Name, contact.Phone)
	}
}`,

  'go-069-go-arrays-memory-internals': `package main

import "fmt"

func main() {
	// Method 1: Declare with zero values
	// the size and the element type travel together: a 5int array is five ints
	var arr1 [5]int // [0, 0, 0, 0, 0]

	// Method 2: Declare with initial values
	var arr2 [5]int = [5]int{1, 2, 3, 4, 5}

	// Method 3: Short declaration with values
	arr3 := [5]int{1, 2, 3, 4, 5}

	// Method 4: Compiler figures out the size from the elements
	arr4 := [...]int{1, 2, 3, 4, 5}

	fmt.Println(arr1, arr2, arr3, arr4)
	fmt.Println(len(arr1), cap(arr1))
}`,

  'go-070-go-slices': `package main

import "fmt"

func main() {
	// Method 1: Slice literal
	s1 := []int{1, 2, 3, 4, 5}

	// Method 2: Using make(type, length)
	s2 := make([]int, 5)

	// Method 3: Using make(type, length, capacity)
	s3 := make([]int, 3, 10)

	// Method 4: Nil slice (no underlying array)
	var s4 []int

	// Method 5: Empty slice (has an underlying array of size 0)
	s5 := []int{}

	fmt.Println(s1, s2, s3, s4, s5)
	fmt.Println(len(s1), cap(s1))
}`,

  'go-071-the-foundation-protobuf-unary-rpc': `mkdir go-grpc-lab && cd go-grpc-lab
go mod init go-grpc-lab
ls -R go-grpc-lab/

sudo apt update
sudo apt install -y protobuf-compiler
protoc --version

mkdir -p proto
cat > proto/calculator.proto << EOF
syntax = "proto3";

package calculator;

option go_package = "go-grpc-lab/proto";

service Calculator {
  rpc Add(AddRequest) returns (AddResponse);
  rpc SquareRoot(SquareRootRequest) returns (SquareRootResponse);
}

message AddRequest {
  int64 a = 1;
  int64 b = 2;
}

message AddResponse {
  int64 result = 1;
}

message SquareRootRequest {
  int64 number = 1;
}

message SquareRootResponse {
  double result = 1;
}
EOF

protoc --go_out=. --go-grpc_out=. proto/calculator.proto
go mod tidy
go build ./...`,

  'go-074-middleware-unary-stream-interceptors': `package main

import (
	"context"
	"log"
	"time"

	"google.golang.org/grpc"
	"google.golang.org/grpc/status"
)

// LoggingUnaryInterceptor intercepts single request/response RPCs
func LoggingUnaryInterceptor(
	ctx context.Context,
	req interface{},
	info *grpc.UnaryServerInfo,
	handler grpc.UnaryHandler,
) (interface{}, error) {
	startTime := time.Now()
	log.Printf("[UNARY INTERCEPTOR] --> Incoming Request: %s", info.FullMethod)

	// Yield control to the actual RPC method
	resp, err := handler(ctx, req)

	duration := time.Since(startTime)

	st, _ := status.FromError(err)

	log.Printf("[UNARY INTERCEPTOR] <-- Completed: %s | Status: %s | Duration: %v",
		info.FullMethod,
		st.Code().String(),
		duration,
	)

	return resp, err
}

// LoggingStreamInterceptor intercepts stream initialization
func LoggingStreamInterceptor(
	srv interface{},
	ss grpc.ServerStream,
	info *grpc.StreamServerInfo,
	handler grpc.StreamHandler,
) error {
	log.Printf("[STREAM INTERCEPTOR] >>> Stream Opened: %s", info.FullMethod)
	err := handler(srv, ss)
	log.Printf("[STREAM INTERCEPTOR] <<< Stream Closed: %s", info.FullMethod)
	return err
}`,

  'go-075-securing-the-wire-tls-metadata-authentic': `mkdir -p certs
openssl req -x509 -newkey rsa:4096 -days 365 -nodes \\
    -keyout certs/server.key \\
    -out certs/server.pem \\
    -subj "/CN=localhost" \\
    -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"

package main

import (
	"context"
	"crypto/tls"
	"log"
	"net"

	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials"
	"google.golang.org/grpc/metadata"
)

func AuthInterceptor(ctx context.Context, req interface{}, info *grpc.UnaryServerInfo, handler grpc.UnaryHandler) (interface{}, error) {
	md, ok := metadata.FromIncomingContext(ctx)
	if !ok {
		return nil, status.Error(codes.Unauthenticated, "missing metadata")
	}
	token := md.Get("authorization")
	if len(token) == 0 || token[0] != "Bearer my-secret-token" {
		return nil, status.Error(codes.Unauthenticated, "invalid token")
	}
	return handler(ctx, req)
}

func main() {
	cert, err := tls.LoadX509KeyPair("certs/server.pem", "certs/server.key")
	if err != nil {
		log.Fatal(err)
	}

	creds := credentials.NewTLS(&tls.Config{Certificates: []tls.Certificate{cert}})

	s := grpc.NewServer(grpc.Creds(creds), grpc.UnaryInterceptor(AuthInterceptor))
	lis, err := net.Listen("tcp", ":50051")
	if err != nil {
		log.Fatal(err)
	}
	log.Println("gRPC server listening on :50051 with TLS")
	log.Fatal(s.Serve(lis))
}`,

  'go-078-instrumenting-go-applications-with-prome': `echo "Clone the lab repository and install Go"

sudo apt update
sudo apt install golang-go
go version

mkdir -p metrics-lab && cd metrics-lab
go mod init metrics-lab
go get github.com/prometheus/client_golang/prometheus
go get github.com/prometheus/client_golang/prometheus/promhttp

cat > main.go << EOF
package main

import (
	"net/http"
	"time"

	"github.com/prometheus/client_golang/prometheus"
	"github.com/prometheus/client_golang/prometheus/promhttp"
)

var (
	requestsTotal = prometheus.NewCounterVec(
		prometheus.CounterOpts{
			Name: "api_http_requests_total",
			Help: "Total number of HTTP requests",
		},
		[]string{"method", "endpoint", "status"},
	)

	requestDuration = prometheus.NewHistogramVec(
		prometheus.HistogramOpts{
			Name:    "api_http_request_duration_seconds",
			Help:    "HTTP request latency",
			Buckets: prometheus.DefBuckets,
		},
		[]string{"method", "endpoint"},
	)

	inFlight = prometheus.NewGauge(
		prometheus.GaugeOpts{
			Name: "api_http_requests_in_flight",
			Help: "Current in-flight HTTP requests",
		},
	)
)

// MetricsMiddleware records latency, status and concurrency for every request.
func MetricsMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		start := time.Now()
		inFlight.Inc()
		defer inFlight.Dec()

		rec := &statusRecorder{ResponseWriter: w, status: http.StatusOK}
		next.ServeHTTP(rec, r)

		requestsTotal.WithLabelValues(r.Method, r.URL.Path, http.StatusText(rec.status)).Inc()
		requestDuration.WithLabelValues(r.Method, r.URL.Path).Observe(time.Since(start).Seconds())
	})
}

func main() {
	prometheus.MustRegister(requestsTotal, requestDuration, inFlight)

	http.Handle("/metrics", promhttp.Handler())
	http.HandleFunc("/books", func(w http.ResponseWriter, r *http.Request) {
		w.Write([]byte("[]"))
	})
	http.ListenAndServe(":8080", MetricsMiddleware(http.DefaultServeMux))
}
EOF

go build -o metrics-lab . && ./metrics-lab
curl http://localhost:8080/metrics`,

  'go-079-integrating-prometheus-for-metrics-colle': `echo "Clone the repository and checkout the instrumented branch"

git clone https://github.com/imon-labs/Monitoring-Go-Application.git
cd Monitoring-Go-Application
git checkout lab-02

# Start the instrumented application
docker compose up -d
docker compose ps

# Verify the metrics endpoint responds
curl http://localhost:8080/metrics

# Create the Prometheus scrape configuration
touch prometheus.yml

cat > prometheus.yml << EOF
# Global Configuration
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'book-api'
    scrape_interval: 10s
    metrics_path: '/metrics'
    static_configs:
      - targets: ['app:8080']
        labels:
          service: 'book-api'
          environment: 'dev'
EOF

# Add the Prometheus service to the compose file
cat >> docker-compose.yml << EOF

  prometheus:
    image: prom/prometheus:latest
    container_name: book-api-prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml:ro
      - prometheus_data:/prometheus
    command:
      - '--config.file=/etc/prometheus/prometheus.yml'
      - '--storage.tsdb.path=/prometheus'
      - '--web.console.libraries=/usr/share/prometheus/console_libraries'
      - '--web.console.templates=/usr/share/prometheus/consoles'
    depends_on:
      - app
    networks:
      - book-api-network

volumes:
  prometheus_data:
EOF

docker compose up -d
docker compose ps

# Confirm Prometheus is scraping the API
curl http://localhost:9090/api/v1/targets
curl 'http://localhost:9090/api/v1/query?query=api_http_requests_total'`,

  'go-080-building-grafana-dashboards-for-visualiz': `echo "Clone the repository (if not already done) and checkout the lab-03 branch"

git clone https://github.com/imon-labs/Monitoring-Go-Application.git
cd Monitoring-Go-Application
git checkout lab-03
git branch

# Start the stack
docker compose up -d
docker compose ps

# Verify Prometheus has the data Grafana will read
curl http://localhost:9090/api/v1/targets
curl 'http://localhost:9090/api/v1/query?query=api_http_requests_total'

# Add the Grafana service to the compose file
cat >> docker-compose.yml << EOF

  grafana:
    image: grafana/grafana:latest
    container_name: book-api-grafana
    ports:
      - "3000:3000"
    environment:
      GF_SECURITY_ADMIN_USER: admin
      GF_SECURITY_ADMIN_PASSWORD: admin
      GF_USERS_ALLOW_SIGN_UP: "false"
    volumes:
      - grafana_data:/var/lib/grafana
      - ./grafana-dashboards:/etc/grafana/provisioning/dashboards
    depends_on:
      - prometheus
    networks:
      - book-api-network

volumes:
  grafana_data:
EOF

# Provision Prometheus as the Grafana data source
mkdir -p grafana-dashboards
cat > grafana-datasources.yml << EOF
apiVersion: 1

datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
    editable: true
EOF

# Provision the dashboard JSON
cat > grafana-dashboards/book-api.json << EOF
{
  "title": "Book API Overview",
  "uid": "book-api-overview",
  "panels": [
    {
      "type": "timeseries",
      "title": "Request Rate",
      "targets": [
        { "expr": "rate(api_http_requests_total[5m])", "legendFormat": "{{method}} {{endpoint}}" }
      ]
    },
    {
      "type": "timeseries",
      "title": "P95 Latency",
      "targets": [
        { "expr": "histogram_quantile(0.95, sum(rate(api_http_request_duration_seconds_bucket[5m])) by (le))" }
      ]
    },
    {
      "type": "stat",
      "title": "In Flight Requests",
      "targets": [
        { "expr": "api_http_requests_in_flight" }
      ]
    },
    {
      "type": "gauge",
      "title": "Books In Database",
      "targets": [
        { "expr": "books_total" }
      ]
    }
  ]
}
EOF

docker compose up -d
docker compose ps

# Grafana UI is served on port 3000 with the default admin login
curl -u admin:admin http://localhost:3000/api/health`,

  'go-081-deploying-go-rest-api-on-kubernetes': `echo "Clone the application repository"

git clone https://github.com/imon-labs/Monitoring-Go-Application.git
cd Monitoring-Go-Application
git checkout lab-01
cd book-api
ls -la

# Build and push the image to Docker Hub
docker login
docker build -t YOUR_DOCKERHUB_USERNAME/book-api:v1 .
docker images | grep book-api
docker push YOUR_DOCKERHUB_USERNAME/book-api:v1

# Create the manifests directory
mkdir k8s
cd k8s
touch namespace.yaml configmap.yaml secret.yaml postgres-pvc.yaml postgres-statefulset.yaml postgres-service.yaml app-deployment.yaml app-service.yaml

cat > namespace.yaml << EOF
apiVersion: v1
kind: Namespace
metadata:
  name: book-api
EOF

cat > configmap.yaml << EOF
apiVersion: v1
kind: ConfigMap
metadata:
  name: book-api-config
  namespace: book-api
data:
  DB_HOST: "postgres"
  DB_PORT: "5432"
  DB_NAME: "booksdb"
  APP_PORT: "8080"
EOF

cat > secret.yaml << EOF
apiVersion: v1
kind: Secret
metadata:
  name: book-api-secrets
  namespace: book-api
type: Opaque
stringData:
  DB_USER: "app"
  DB_PASSWORD: "appsecret"
EOF

cat > postgres-pvc.yaml << EOF
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: postgres-pvc
  namespace: book-api
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 1Gi
EOF

cat > postgres-statefulset.yaml << EOF
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: postgres
  namespace: book-api
spec:
  serviceName: postgres
  replicas: 1
  selector:
    matchLabels:
      app: postgres
  template:
    metadata:
      labels:
        app: postgres
    spec:
      containers:
        - name: postgres
          image: postgres:15-alpine
          ports:
            - containerPort: 5432
          env:
            - name: POSTGRES_USER
              valueFrom:
                secretKeyRef:
                  name: book-api-secrets
                  key: DB_USER
            - name: POSTGRES_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: book-api-secrets
                  key: DB_PASSWORD
            - name: POSTGRES_DB
              valueFrom:
                configMapKeyRef:
                  name: book-api-config
                  key: DB_NAME
          volumeMounts:
            - name: postgres-data
              mountPath: /var/lib/postgresql/data
  volumeClaimTemplates:
    - metadata:
        name: postgres-data
      spec:
        accessModes: ["ReadWriteOnce"]
        resources:
          requests:
            storage: 1Gi
EOF

cat > postgres-service.yaml << EOF
apiVersion: v1
kind: Service
metadata:
  name: postgres
  namespace: book-api
spec:
  clusterIP: None
  selector:
    app: postgres
  ports:
    - port: 5432
      targetPort: 5432
EOF

cat > app-deployment.yaml << EOF
apiVersion: apps/v1
kind: Deployment
metadata:
  name: book-api
  namespace: book-api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: book-api
  template:
    metadata:
      labels:
        app: book-api
    spec:
      containers:
        - name: book-api
          image: YOUR_DOCKERHUB_USERNAME/book-api:v1
          ports:
            - containerPort: 8080
          env:
            - name: DB_HOST
              valueFrom:
                configMapKeyRef:
                  name: book-api-config
                  key: DB_HOST
            - name: DB_PORT
              valueFrom:
                configMapKeyRef:
                  name: book-api-config
                  key: DB_PORT
            - name: DB_USER
              valueFrom:
                secretKeyRef:
                  name: book-api-secrets
                  key: DB_USER
            - name: DB_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: book-api-secrets
                  key: DB_PASSWORD
          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"
            limits:
              cpu: "500m"
              memory: "512Mi"
EOF

cat > app-service.yaml << EOF
apiVersion: v1
kind: Service
metadata:
  name: book-api
  namespace: book-api
spec:
  type: NodePort
  selector:
    app: book-api
  ports:
    - port: 8080
      targetPort: 8080
      nodePort: 30080
EOF

kubectl apply -f k8s/
kubectl get all -n book-api
kubectl logs -n book-api deployment/book-api`,

  'go-082-deploying-go-rest-api-with-prometheus-on': `echo "Clone the application repository"

git clone https://github.com/imon-labs/Monitoring-Go-Application.git
cd Monitoring-Go-Application
git checkout lab-03
ls -la

# Build and push the instrumented image
docker login
docker build -t YOUR_DOCKERHUB_USERNAME/book-api:v2-metrics .
docker images | grep book-api
docker push YOUR_DOCKERHUB_USERNAME/book-api:v2-metrics

# Create the manifests directory
mkdir k8s
cd k8s
touch namespace.yaml configmap.yaml secret.yaml postgres-pvc.yaml postgres-statefulset.yaml postgres-service.yaml app-deployment.yaml app-service.yaml prometheus-configmap.yaml prometheus-pvc.yaml prometheus-deployment.yaml prometheus-service.yaml

cat > namespace.yaml << EOF
apiVersion: v1
kind: Namespace
metadata:
  name: book-api
EOF

cat > configmap.yaml << EOF
apiVersion: v1
kind: ConfigMap
metadata:
  name: book-api-config
  namespace: book-api
data:
  DB_HOST: "postgres"
  DB_PORT: "5432"
  DB_NAME: "booksdb"
  APP_PORT: "8080"
EOF

cat > secret.yaml << EOF
apiVersion: v1
kind: Secret
metadata:
  name: book-api-secrets
  namespace: book-api
type: Opaque
stringData:
  DB_USER: "app"
  DB_PASSWORD: "appsecret"
EOF

cat > prometheus-configmap.yaml << EOF
apiVersion: v1
kind: ConfigMap
metadata:
  name: prometheus-config
  namespace: book-api
data:
  prometheus.yml: |
    global:
      scrape_interval: 15s
    scrape_configs:
      - job_name: 'book-api'
        metrics_path: '/metrics'
        static_configs:
          - targets: ['book-api:8080']
EOF

cat > prometheus-pvc.yaml << EOF
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: prometheus-pvc
  namespace: book-api
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 2Gi
EOF

cat > prometheus-deployment.yaml << EOF
apiVersion: apps/v1
kind: Deployment
metadata:
  name: prometheus
  namespace: book-api
spec:
  replicas: 1
  selector:
    matchLabels:
      app: prometheus
  template:
    metadata:
      labels:
        app: prometheus
    spec:
      containers:
        - name: prometheus
          image: prom/prometheus:latest
          args:
            - '--config.file=/etc/prometheus/prometheus.yml'
            - '--storage.tsdb.path=/prometheus'
            - '--storage.tsdb.retention.time=30d'
          ports:
            - containerPort: 9090
          volumeMounts:
            - name: prometheus-config
              mountPath: /etc/prometheus
            - name: prometheus-data
              mountPath: /prometheus
      volumes:
        - name: prometheus-config
          configMap:
            name: prometheus-config
        - name: prometheus-data
          persistentVolumeClaim:
            claimName: prometheus-pvc
EOF

cat > prometheus-service.yaml << EOF
apiVersion: v1
kind: Service
metadata:
  name: prometheus
  namespace: book-api
spec:
  selector:
    app: prometheus
  ports:
    - port: 9090
      targetPort: 9090
EOF

kubectl apply -f k8s/
kubectl get all -n book-api
kubectl logs -n book-api deployment/prometheus`,

  'go-083-deploying-go-rest-api-with-prometheus-an': `echo "Clone the application repository"

git clone https://github.com/imon-labs/Monitoring-Go-Application.git
cd Monitoring-Go-Application
git checkout lab-04
ls -la

# Build and push the fully instrumented image
docker login
docker build -t YOUR_DOCKERHUB_USERNAME/book-api:v3-full .
docker images | grep book-api
docker push YOUR_DOCKERHUB_USERNAME/book-api:v3-full

# Create the manifests directory
mkdir k8s
cd k8s
touch namespace.yaml configmap.yaml secret.yaml postgres-pvc.yaml postgres-statefulset.yaml postgres-service.yaml app-deployment.yaml app-service.yaml prometheus-configmap.yaml prometheus-pvc.yaml prometheus-deployment.yaml prometheus-service.yaml grafana-pvc.yaml grafana-deployment.yaml grafana-service.yaml

cat > namespace.yaml << EOF
apiVersion: v1
kind: Namespace
metadata:
  name: book-api
EOF

cat > configmap.yaml << EOF
apiVersion: v1
kind: ConfigMap
metadata:
  name: book-api-config
  namespace: book-api
data:
  DB_HOST: "postgres"
  DB_PORT: "5432"
  DB_NAME: "booksdb"
  APP_PORT: "8080"
EOF

cat > secret.yaml << EOF
apiVersion: v1
kind: Secret
metadata:
  name: book-api-secrets
  namespace: book-api
type: Opaque
stringData:
  DB_USER: "app"
  DB_PASSWORD: "appsecret"
  GF_ADMIN_PASSWORD: "admin"
EOF

cat > grafana-pvc.yaml << EOF
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: grafana-pvc
  namespace: book-api
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 1Gi
EOF

cat > grafana-deployment.yaml << EOF
apiVersion: apps/v1
kind: Deployment
metadata:
  name: grafana
  namespace: book-api
spec:
  replicas: 1
  selector:
    matchLabels:
      app: grafana
  template:
    metadata:
      labels:
        app: grafana
    spec:
      containers:
        - name: grafana
          image: grafana/grafana:latest
          ports:
            - containerPort: 3000
          env:
            - name: GF_SECURITY_ADMIN_USER
              value: "admin"
            - name: GF_SECURITY_ADMIN_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: book-api-secrets
                  key: GF_ADMIN_PASSWORD
          volumeMounts:
            - name: grafana-data
              mountPath: /var/lib/grafana
      volumes:
        - name: grafana-data
          persistentVolumeClaim:
            claimName: grafana-pvc
EOF

cat > grafana-service.yaml << EOF
apiVersion: v1
kind: Service
metadata:
  name: grafana
  namespace: book-api
spec:
  type: NodePort
  selector:
    app: grafana
  ports:
    - port: 3000
      targetPort: 3000
      nodePort: 30300
EOF

kubectl apply -f k8s/
kubectl get all -n book-api
kubectl get pvc -n book-api`,

  'go-084-go-concurrency-patterns-building-an-ec2-': `# Clone the VM-LaunchPad repository on the simple-ec2-api branch
git clone -b simple-ec2-api https://github.com/imon-labs/VM-LaunchPad.git
cd VM-LaunchPad
ls -R VM-LaunchPad/

cat VM-LaunchPad/README.md
cat VM-LaunchPad/go.mod

# Build the API
cd VM-LaunchPad
go build ./...
go vet ./...
go test ./... -race

# Run it and hit the endpoints
go run . &
sleep 2
curl http://localhost:8080/api/instances
curl http://localhost:8080/api/instances/i-0123456789abcdef0`,

  'go-085-gobox-process-manager-lab': `echo "Initialize a new module"
echo "Initialize a new module for the GoBox process manager"

# go mod init <module-path>
echo "Example: go mod init github.com/username/projectname"
go mod init <module-path>
mkdir gobox
cd gobox
go mod init github.com/yourusername/gobox

cat go.mod
ls -la gobox/

cat > process.go << EOF
package main

import "time"

// BaseProcess holds the fields shared by every managed process.
type BaseProcess struct {
	PID       int       \`json:"pid"\`
	Name      string    \`json:"name"\`
	Type      string    \`json:"type"\`
	Status    string    \`json:"status"\`
	Memory    int64     \`json:"memory"\`
	CreatedAt time.Time \`json:"created_at"\`
}

// Process is the interface every process type satisfies.
type Process interface {
	GetPID() int
	GetStatus() string
	Start() error
	Stop() error
}

// WebProcess serves HTTP traffic on a port.
type WebProcess struct {
	BaseProcess
	Port     int
	Requests int64
}

// DatabaseProcess holds a pool of database connections.
type DatabaseProcess struct {
	BaseProcess
	Connections int
	Queries     int64
}

// WorkerProcess consumes jobs from a queue.
type WorkerProcess struct {
	BaseProcess
	JobsDone  int64
	QueueSize int
}

// CacheProcess keeps hot keys in memory.
type CacheProcess struct {
	BaseProcess
	Keys    int
	HitRate float64
}

// GetPID returns the operating system process id.
func (p *BaseProcess) GetPID() int {
	return p.PID
}

// GetStatus returns the current lifecycle status.
func (p *BaseProcess) GetStatus() string {
	return p.Status
}
EOF

cat > registry.go << EOF
package main

import (
	"fmt"
	"sync"
)

// Registry stores every managed process by pid.
type Registry struct {
	mu       sync.RWMutex
	processes map[int]Process
}

// NewRegistry creates an empty process registry.
func NewRegistry() *Registry {
	return &Registry{processes: make(map[int]Process)}
}

// Register adds a process to the registry.
func (r *Registry) Register(p Process) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.processes[p.GetPID()] = p
}

// Get looks a process up by pid.
func (r *Registry) Get(pid int) (Process, bool) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	p, ok := r.processes[pid]
	return p, ok
}

// List returns every registered process.
func (r *Registry) List() []Process {
	r.mu.RLock()
	defer r.mu.RUnlock()
	out := make([]Process, 0, len(r.processes))
	for _, p := range r.processes {
		out = append(out, p)
	}
	return out
}
EOF

cat > main.go << EOF
package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

func main() {
	registry := NewRegistry()

	scanner := bufio.NewScanner(os.Stdin)
	for {
		fmt.Print("gobox> ")
		if !scanner.Scan() {
			break
		}
		line := strings.TrimSpace(scanner.Text())
		if line == "exit" {
			break
		}
		fmt.Println("running:", line)
	}
}
EOF

cd gobox && go build ./... && go run .`,

  'go-086-gobox-process-manager-lab': `echo "Create the project folder and initialize the Go module"
mkdir gobox
cd gobox
go mod init github.com/yourusername/gobox

cat go.mod
ls -la gobox/

cat > errors.go << EOF
package main

import "errors"

// ErrProcessNotFound is returned when a pid is not in the registry.
var ErrProcessNotFound = errors.New("process not found")

// ErrProcessExists is returned when a pid is already registered.
var ErrProcessExists = errors.New("process already exists")

// ErrInvalidPID is returned for a malformed pid argument.
var ErrInvalidPID = errors.New("invalid pid")
EOF

cat > utils.go << EOF
package main

import (
	"fmt"
	"strconv"
)

// ValidatePID parses and validates a pid argument.
func ValidatePID(raw string) (int, error) {
	pid, err := strconv.Atoi(raw)
	if err != nil || pid <= 0 {
		return 0, ErrInvalidPID
	}
	return pid, nil
}

// ValidateName checks that a process name is usable.
func ValidateName(name string) error {
	if name == "" {
		return fmt.Errorf("name cannot be empty")
	}
	return nil
}
EOF

cat > filters.go << EOF
package main

// ProcessFilter narrows a process list.
type ProcessFilter func(Process) bool

// ByStatus keeps processes in the given status.
func ByStatus(status string) ProcessFilter {
	return func(p Process) bool {
		return p.GetStatus() == status
	}
}

// ByType keeps processes of the given type.
func ByType(kind string) ProcessFilter {
	return func(p Process) bool {
		return p.GetType() == kind
	}
}

// Filter applies every filter in order.
func Filter(processes []Process, filters ...ProcessFilter) []Process {
	out := make([]Process, 0, len(processes))
	for _, p := range processes {
		keep := true
		for _, f := range filters {
			if !f(p) {
				keep = false
				break
			}
		}
		if keep {
			out = append(out, p)
		}
	}
	return out
}
EOF

cat > commands.go << EOF
package main

import (
	"fmt"
	"strconv"
)

// CommandHandler dispatches a REPL line to the right handler.
type CommandHandler struct {
	registry *Registry
}

// NewCommandHandler wires a handler to a registry.
func NewCommandHandler(r *Registry) *CommandHandler {
	return &CommandHandler{registry: r}
}

// Execute runs one command line.
func (h *CommandHandler) Execute(line string) error {
	switch {
	case len(line) > 6 && line[:6] == "start ":
		pid, err := strconv.Atoi(line[6:])
		if err != nil {
			return err
		}
		h.registry.Register(&WebProcess{BaseProcess: BaseProcess{PID: pid, Name: "web", Status: "running"}})
		return nil
	case len(line) > 5 && line[:5] == "list ":
		for _, p := range h.registry.List() {
			fmt.Printf("%d %s %s\\n", p.GetPID(), p.GetStatus(), p.GetType())
		}
		return nil
	}
	return nil
}
EOF

cd gobox && go build ./... && go run .`,

  'orm-001-database-and-table-creation-with-sqlite': `python3 -m venv venv
source venv/bin/activate
pip install pytest

git clone https://github.com/imon-labs/ORM-Lab-01.git
cd ORM-Lab-01
touch imonframe/orm.py

cat > imonframe/orm.py << EOF
import inspect
import sqlite3


class Database:
    def __init__(self, path):
        self.conn = sqlite3.Connection(path)

    @property
    def tables(self):
        SELECT_TABLES_SQL = "SELECT name FROM sqlite_master WHERE type = 'table';"
        return [x[0] for x in self.conn.execute(SELECT_TABLES_SQL).fetchall()]

    def create(self, table):
        self.conn.execute(table._get_create_sql())


class Table:
    @classmethod
    def _get_create_sql(cls):
        CREATE_TABLE_SQL = "CREATE TABLE IF NOT EXISTS {name} ({fields});"
        fields = [
            "id INTEGER PRIMARY KEY AUTOINCREMENT",
        ]

        for name, field in inspect.getmembers(cls):
            if isinstance(field, Column):
                fields.append(f"{name} {field.sql_type}")
            elif isinstance(field, ForeignKey):
                fields.append(f"{name}_id INTEGER")

        fields = ", ".join(fields)
        name = cls.__name__.lower()
        return CREATE_TABLE_SQL.format(name=name, fields=fields)


class Column:
    def __init__(self, column_type):
        self.type = column_type

    @property
    def sql_type(self):
        SQLITE_TYPE_MAP = {
            int: "INTEGER",
            float: "REAL",
            str: "TEXT",
            bytes: "BLOB",
            bool: "INTEGER",
        }
        return SQLITE_TYPE_MAP[self.type]


class ForeignKey:
    def __init__(self, table):
        self.table = table
EOF

cat > test_orm.py << EOF
import os
import sqlite3

from imonframe.orm import Database, Table, Column, ForeignKey


def test_create_db(db):
    assert isinstance(db.conn, sqlite3.Connection)
    assert db.tables == []


def test_define_tables(Author, Book):
    assert Author.name.type == str
    assert Book.author.table == Author
    assert Author.name.sql_type == "TEXT"
    assert Author.age.sql_type == "INTEGER"


def test_create_tables(db, Author, Book):
    db.create(Author)
    db.create(Book)

    assert Author._get_create_sql() == "CREATE TABLE IF NOT EXISTS author (id INTEGER PRIMARY KEY AUTOINCREMENT, age INTEGER, name TEXT);"

    for table in ("author", "book"):
        assert table in db.tables
EOF

cat > conftest.py << EOF
import os
import pytest

from imonframe.orm import Database, Table, Column, ForeignKey


@pytest.fixture
def db():
    DB_PATH = "./test.db"
    if os.path.exists(DB_PATH):
        os.remove(DB_PATH)
    return Database(DB_PATH)


@pytest.fixture
def Author():
    class Author(Table):
        name = Column(str)
        age = Column(int)

    return Author


@pytest.fixture
def Book(Author):
    class Book(Table):
        title = Column(str)
        published = Column(bool)
        author = ForeignKey(Author)

    return Book
EOF

pytest test_orm.py -v

# The three ways of asking for the same row
python3 << EOF
from imonframe.orm import Database, Table, Column

class User(Table):
    name = Column(str)
    email = Column(str)

db = Database("./users.db")
db.create(User)

cursor = db.conn.execute("INSERT INTO user (name, email) VALUES ('Sabbir', 'user@example.com');")
db.conn.commit()

row = db.conn.execute("SELECT * FROM users WHERE email = 'user@example.com';").fetchall()

user = User.objects.get(email='user@example.com')

user = session.query(User).filter(email='user@example.com').one()
EOF`,

  'orm-002-creating-instances-and-inserting-rows-in': `echo "You can define tables with a class per table"

cat > tables.py << EOF
class Author(Table):
    name = Column(str)
    age = Column(int)


class Book(Table):
    title = Column(str)
    published = Column(bool)
    author = ForeignKey(Author)
EOF

cat > imonframe/orm.py << EOF
import inspect
import sqlite3


class Database:
    def __init__(self, path):
        self.conn = sqlite3.Connection(path)

    @property
    def tables(self):
        SELECT_TABLES_SQL = "SELECT name FROM sqlite_master WHERE type = 'table';"
        return [x[0] for x in self.conn.execute(SELECT_TABLES_SQL).fetchall()]

    def create(self, table):
        self.conn.execute(table._get_create_sql())

    def save(self, instance):
        sql, values = instance._get_insert_sql()
        cursor = self.conn.execute(sql, values)
        self.conn.commit()
        instance.id = cursor.lastrowid
        return instance


class Table:
    @classmethod
    def _get_create_sql(cls):
        CREATE_TABLE_SQL = "CREATE TABLE IF NOT EXISTS {name} ({fields});"
        fields = ["id INTEGER PRIMARY KEY AUTOINCREMENT"]
        for name, field in inspect.getmembers(cls):
            if isinstance(field, Column):
                fields.append(f"{name} {field.sql_type}")
            elif isinstance(field, ForeignKey):
                fields.append(f"{name}_id INTEGER")
        return CREATE_TABLE_SQL.format(name=cls.__name__.lower(), fields=", ".join(fields))

    def _get_insert_sql(self):
        INSERT_SQL = 'INSERT INTO {name} ({fields}) VALUES ({placeholders});'
        fields = []
        values = []
        for name, field in inspect.getmembers(self.__class__):
            if isinstance(field, Column):
                fields.append(name)
                values.append(getattr(self, name))
            elif isinstance(field, ForeignKey):
                fields.append(name + "_id")
                values.append(getattr(self, name).id)
        sql = INSERT_SQL.format(
            name=self.__class__.__name__.lower(),
            fields=", ".join(fields),
            placeholders=", ".join(["?"] * len(fields)),
        )
        return sql, values


class Column:
    def __init__(self, column_type):
        self.type = column_type

    @property
    def sql_type(self):
        SQLITE_TYPE_MAP = {
            int: "INTEGER",
            float: "REAL",
            str: "TEXT",
            bytes: "BLOB",
            bool: "INTEGER",
        }
        return SQLITE_TYPE_MAP[self.type]


class ForeignKey:
    def __init__(self, table):
        self.table = table
EOF

cat > test_orm.py << EOF
from imonframe.orm import Database, Table, Column, ForeignKey


def test_save_author(db, Author):
    nabil = Author(name="Ahnaf Nabil", age=24)
    db.save(nabil)

    assert nabil.id == 1
    assert Author._get_create_sql() == "CREATE TABLE IF NOT EXISTS author (id INTEGER PRIMARY KEY AUTOINCREMENT, age INTEGER, name TEXT);"


def test_save_book(db, Author, Book):
    nabil = Author(name="Ahnaf Nabil", age=24)
    db.save(nabil)

    book = Book(title="Building an ORM", published=True, author=nabil)
    db.save(book)

    assert book.id == 1
EOF

pytest test_orm.py -v`,

  'orm-003-querying-data-with-select-statements': `echo "You can create and save instances, then read them back"

cat > imonframe/orm.py << EOF
import inspect
import sqlite3


class Database:
    def __init__(self, path):
        self.conn = sqlite3.Connection(path)

    @property
    def tables(self):
        SELECT_TABLES_SQL = "SELECT name FROM sqlite_master WHERE type = 'table';"
        return [x[0] for x in self.conn.execute(SELECT_TABLES_SQL).fetchall()]

    def create(self, table):
        self.conn.execute(table._get_create_sql())

    def save(self, instance):
        sql, values = instance._get_insert_sql()
        cursor = self.conn.execute(sql, values)
        self.conn.commit()
        instance.id = cursor.lastrowid
        return instance

    def all(self, table):
        sql, fields = table._get_select_all_sql()
        rows = self.conn.execute(sql).fetchall()
        return [self._build_instance(table, fields, row) for row in rows]

    def get(self, table, id=None):
        if id is not None:
            sql, fields = table._get_select_where_sql()
            row = self.conn.execute(sql, (id,)).fetchone()
            if row is None:
                return None
            return self._build_instance(table, fields, row)

        sql, fields = table._get_select_all_sql()
        row = self.conn.execute(sql).fetchone()
        return self._build_instance(table, fields, row)

    def _build_instance(self, table, fields, row):
        instance = table()
        for field, value in zip(fields, row):
            setattr(instance, field, value)
        return instance


class Table:
    @classmethod
    def _get_create_sql(cls):
        CREATE_TABLE_SQL = "CREATE TABLE IF NOT EXISTS {name} ({fields});"
        fields = ["id INTEGER PRIMARY KEY AUTOINCREMENT"]
        for name, field in inspect.getmembers(cls):
            if isinstance(field, Column):
                fields.append(f"{name} {field.sql_type}")
            elif isinstance(field, ForeignKey):
                fields.append(f"{name}_id INTEGER")
        return CREATE_TABLE_SQL.format(name=cls.__name__.lower(), fields=", ".join(fields))

    @classmethod
    def _get_select_all_sql(cls):
        SELECT_ALL_SQL = 'SELECT {fields} FROM {name};'
        fields = ['id']
        for name, field in inspect.getmembers(cls):
            if isinstance(field, Column):
                fields.append(name)
            if isinstance(field, ForeignKey):
                fields.append(name + "_id")
        sql = SELECT_ALL_SQL.format(name=cls.__name__.lower(), fields=", ".join(fields))
        return sql, fields

    @classmethod
    def _get_select_where_sql(cls):
        SELECT_WHERE_SQL = 'SELECT {fields} FROM {name} WHERE id = ?;'
        fields = ['id']
        for name, field in inspect.getmembers(cls):
            if isinstance(field, Column):
                fields.append(name)
            if isinstance(field, ForeignKey):
                fields.append(name + "_id")
        sql = SELECT_WHERE_SQL.format(name=cls.__name__.lower(), fields=", ".join(fields))
        return sql, fields
EOF

cat > test_orm.py << EOF
from imonframe.orm import Database, Table, Column, ForeignKey


def test_query_all_authors(db, Author):
    nabil = Author(name="Ahnaf Nabil", age=24)
    db.save(nabil)

    minhaz = Author(name="Minhaz Jisun", age=24)
    db.save(minhaz)

    authors = db.all(Author)

    assert len(authors) == 2
    assert authors[0].name == "Ahnaf Nabil"
    assert {a.name for a in authors} == {"Ahnaf Nabil", "Minhaz Jisun"}


def test_query_author_by_id(db, Author):
    nabil = Author(name="Ahnaf Nabil", age=24)
    db.save(nabil)

    author = db.get(Author, id=1)

    assert author.id == 1
    assert author.name == "Ahnaf Nabil"
    assert author.age == 24
EOF

pytest test_orm.py -v

# Create and save instances, then read them back
python3 << EOF
from imonframe.orm import Database, Table, Column

class Author(Table):
    name = Column(str)
    age = Column(int)

db = Database("./test.db")
db.create(Author)

nabil = Author(name="Ahnaf Nabil", age=24)
db.save(nabil)

Authorname = nabil.name
print(Authorname)

authors = db.all(Author)
for author in authors:
    print(author.id, author.name, author.age)
EOF`,

  'orm-004-implementing-update-and-delete-operation': `echo "You can create and save instances, then update and delete them"

cat > imonframe/orm.py << EOF
import inspect
import sqlite3


class Database:
    def __init__(self, path):
        self.conn = sqlite3.Connection(path)

    @property
    def tables(self):
        SELECT_TABLES_SQL = "SELECT name FROM sqlite_master WHERE type = 'table';"
        return [x[0] for x in self.conn.execute(SELECT_TABLES_SQL).fetchall()]

    def create(self, table):
        self.conn.execute(table._get_create_sql())

    def save(self, instance):
        sql, values = instance._get_insert_sql()
        cursor = self.conn.execute(sql, values)
        self.conn.commit()
        instance.id = cursor.lastrowid
        return instance

    def all(self, table):
        sql, fields = table._get_select_all_sql()
        rows = self.conn.execute(sql).fetchall()
        return [self._build_instance(table, fields, row) for row in rows]

    def get(self, table, id=None):
        sql, fields = table._get_select_where_sql()
        row = self.conn.execute(sql, (id,)).fetchone()
        if row is None:
            return None
        return self._build_instance(table, fields, row)

    def update(self, instance):
        sql, values = instance._get_update_sql()
        self.conn.execute(sql, values)
        self.conn.commit()

    def delete(self, table, id):
        DELETE_SQL = 'DELETE FROM {name} WHERE id = ?;'
        sql = DELETE_SQL.format(name=table.__name__.lower())
        self.conn.execute(sql, (id,))
        self.conn.commit()


class Table:
    @classmethod
    def _get_create_sql(cls):
        CREATE_TABLE_SQL = "CREATE TABLE IF NOT EXISTS {name} ({fields});"
        fields = ["id INTEGER PRIMARY KEY AUTOINCREMENT"]
        for name, field in inspect.getmembers(cls):
            if isinstance(field, Column):
                fields.append(f"{name} {field.sql_type}")
            elif isinstance(field, ForeignKey):
                fields.append(f"{name}_id INTEGER")
        return CREATE_TABLE_SQL.format(name=cls.__name__.lower(), fields=", ".join(fields))

    def _get_update_sql(self):
        UPDATE_SQL = 'UPDATE {name} SET {fields} WHERE id = ?;'
        fields = []
        values = []
        for name, field in inspect.getmembers(self.__class__):
            if isinstance(field, Column):
                fields.append(name)
                values.append(getattr(self, name))
            elif isinstance(field, ForeignKey):
                fields.append(name + "_id")
                values.append(getattr(self, name).id)

        values.append(getattr(self, 'id'))

        sql = UPDATE_SQL.format(
            name=self.__class__.__name__.lower(),
            fields=', '.join([f"{field} = ?" for field in fields])
        )

        return sql, values
EOF

cat > test_orm.py << EOF
from imonframe.orm import Database, Table, Column, ForeignKey


def test_update_author(db, Author):
    nabil = Author(name="Ahnaf Nabil", age=24)
    db.save(nabil)

    nabil.age = 25
    db.update(nabil)

    updated = db.get(Author, id=nabil.id)
    assert updated.age == 25


def test_delete_author(db, Author):
    nabil = Author(name="Ahnaf Nabil", age=24)
    db.save(nabil)

    db.delete(Author, id=nabil.id)

    assert db.all(Author) == []
EOF

pytest test_orm.py -v

# Create and save instances, update them and remove them again
python3 << EOF
from imonframe.orm import Database, Table, Column

class Author(Table):
    name = Column(str)
    age = Column(int)

db = Database("./test.db")
db.create(Author)

nabil = Author(name="Ahnaf Nabil", age=24)
db.save(nabil)

Authorname = nabil.name
print(Authorname)

nabil.age = 25
db.update(nabil)

db.delete(Author, id=nabil.id)
EOF`,

  'orm-005-integrating-orm-with-web-framework-and-p': `echo "Without database (in-memory): POST /books → Store in Python list → Data lost on restart"
echo "With database (ORM): POST /books -> Save to database -> Data persists forever"

git clone https://github.com/imon-labs/ORM-Lab-05.git
cd ORM-Lab-05

# Bump the framework version that carries the ORM
cat > setup.py << EOF
from setuptools import setup, find_packages

setup(
    name="imonframe",
    version="0.0.3",
    packages=find_packages(),
    include_package_data=True,
    python_requires=">=3.8",
    install_requires=[
        "parse",
        "webob",
        "requests-wsgi-adapter",
        "jinja2",
        "whitenoise",
    ],
)
EOF

python3 setup.py sdist bdist_wheel
pip install twine
twine upload dist/*

# Clone the web application that uses the framework
git clone https://github.com/imon-labs/ImonFrame-Webapp.git
cd ImonFrame-Webapp
pip install imonframe==0.0.3

cat > app.py << EOF
from imonframe.api import API
from imonframe.orm import Database, Table, Column

db = Database("./books.db")


class Book(Table):
    title = Column(str)
    author = Column(str)
    published = Column(bool)


db.create(Book)

app = API()


@app.route("/books")
def index(req, resp):
    books = db.all(Book)
    resp.text = "\\n".join([f"{b.id}: {b.title}" for b in books])


@app.route("/books", method="POST")
def create(req, resp):
    payload = req.json
    book = Book(title=payload["title"], author=payload["author"], published=True)
    db.save(book)
    resp.text = f"created {book.title}"
EOF

python3 app.py
curl -X POST http://localhost:8080/books -d '{"title": "Building an ORM", "author": "Ahnaf Nabil"}'
curl http://localhost:8080/books`,

  'webframework-001-building-your-first-python-web-applicati': `cat > wsgi_demo.py << EOF
def application(environ, start_response):
    # Extract and format environment variables
    response_body = [
        f'{key}: {value}' for key, value in sorted(environ.items())
    ]
    response_body = '\\n'.join(response_body)

    # Set response status and headers
    status = '200 OK'
    response_headers = [
        ('Content-type', 'text/plain'),
    ]

    # Call start_response with status and headers
    start_response(status, response_headers)

    # Return response body as bytes in an iterable
    return [response_body.encode('utf-8')]


from wsgiref.simple_server import make_server

if __name__ == '__main__':
    server = make_server('localhost', 8000, application)
    print('Serving on http://localhost:8000 ...')
    server.serve_forever()
EOF

python3 wsgi_demo.py

echo "HTTP_HOST: localhost:8000"
echo "PATH_INFO: /"
echo "REQUEST_METHOD: GET"`,

  'webframework-002-building-request-handlers-and-routing-sy': `echo "From Lab 01 - Raw WSGI application"

mkdir ImonFrame
cd ImonFrame
python3 -m venv venv
source venv/bin/activate
pip3 install gunicorn webob parse

cat > api.py << EOF
from parse import parse
from webob import Request, Response


class API:
    def __init__(self):
        self.routes = {}

    def __call__(self, environ, start_response):
        request = Request(environ)
        response = self.handle_request(request)
        return response(environ, start_response)

    def route(self, path):
        def wrapper(handler):
            self.routes[path] = handler
            return handler
        return wrapper

    def default_response(self, response):
        response.status_code = 404
        response.text = "Not found."

    def find_handler(self, request_path):
        for path, handler in self.routes.items():
            parse_result = parse(path, request_path)
            if parse_result is not None:
                return handler, parse_result.named
        return None, None

    def handle_request(self, request):
        response = Response()
        handler, kwargs = self.find_handler(request_path=request.path)

        if handler is None:
            return self.default_response(response)

        if hasattr(handler, "__call__") and hasattr(handler, "get"):
            handler = getattr(handler, request.method.lower(), None)
            if handler is None:
                return self.default_response(response)

        handler(request, response, **kwargs)
        return response
EOF

cat > app.py << EOF
from api import API

app = API()


@app.route("/")
def index(request, response):
    response.text = "Hello, World!"


@app.route("/books")
def books(request, response):
    response.text = "List all books"


@app.route("/books/{id:d}")
def book_detail(request, response, id):
    response.text = f"Book #{id}"


@app.route("/users/{username}")
def user_profile(request, response, username):
    response.text = f"Profile of {username}"
EOF

gunicorn app:app

echo "environ contains: REQUEST_METHOD, PATH_INFO, QUERY_STRING, etc."

cat > raw_wsgi.py << EOF
def application(environ, start_response):
    response_body = f"Path: {environ['PATH_INFO']}"
    start_response('200 OK', [('Content-type', 'text/plain')])
    return [response_body.encode('utf-8')]
EOF`,

  'webframework-003-duplicate-route-detection-and-class-base': `echo "From Lab 02 - Basic routing capabilities"

cat > api.py << EOF
import inspect
from parse import parse
from webob import Request, Response


class API:
    def __init__(self):
        self.routes = {}

    def __call__(self, environ, start_response):
        request = Request(environ)
        response = self.handle_request(request)
        return response(environ, start_response)

    def route(self, path):
        def wrapper(handler):
            assert path not in self.routes, "Such route already exists."
            self.routes[path] = handler
            return handler
        return wrapper

    def default_response(self, response):
        response.status_code = 404
        response.text = "Not found."

    def find_handler(self, request_path):
        for path, handler in self.routes.items():
            parse_result = parse(path, request_path)
            if parse_result is not None:
                return handler, parse_result.named
        return None, None

    def handle_request(self, request):
        response = Response()
        handler, kwargs = self.find_handler(request_path=request.path)

        if handler is None:
            return self.default_response(response)

        if inspect.isclass(handler):
            handler = handler()
            method = getattr(handler, request.method.lower(), None)
            if method is None:
                return self.default_response(response)
            method(request, response, **kwargs)
            return response

        handler(request, response, **kwargs)
        return response
EOF

cat > app.py << EOF
from api import API

app = API()


@app.route("/hello/{name}")
def greeting(request, response, name):
    response.text = f"Hello, {name}!"


@app.route("/books")
class BooksResource:
    def get(self, request, response):
        response.text = "List all books"

    def post(self, request, response):
        response.text = "Create a book"
EOF

gunicorn app:app
curl http://localhost:8000/hello/name
echo /hello/name`,

  'webframework-004-unit-testing-and-test-client-implementat': `python3 -m venv venv
source venv/bin/activate
pip3 install gunicorn webob parse pytest pytest-cov

cat > conftest.py << EOF
import pytest
from webob import Request

from api import API


@pytest.fixture
def api():
    return API()


@pytest.fixture
def client(api):
    return api.test_session()
EOF

cat > api.py << EOF
from parse import parse
from webob import Request, Response


class API:
    def __init__(self):
        self.routes = {}

    def route(self, path):
        def wrapper(handler):
            assert path not in self.routes, "Such route already exists."
            self.routes[path] = handler
            return handler
        return wrapper

    def test_session(self, environ=None, status=200, headers=None, **kwargs):
        # A WSGI test client that calls the app without a running server
        request = Request(environ or {})
        response = self.handle_request(request)
        return response

    def __call__(self, environ, start_response):
        request = Request(environ)
        response = self.handle_request(request)
        return response(environ, start_response)

    def handle_request(self, request):
        response = Response()
        handler, kwargs = self.find_handler(request_path=request.path)
        if handler is None:
            return self.default_response(response)
        handler(request, response, **kwargs)
        return response

    def default_response(self, response):
        response.status_code = 404
        response.text = "Not found."

    def find_handler(self, request_path):
        for path, handler in self.routes.items():
            parse_result = parse(path, request_path)
            if parse_result is not None:
                return handler, parse_result.named
        return None, None
EOF

cat > test_imonframe.py << EOF
def test_index(client):
    resp = client.get("/")
    assert resp.status_code == 200


def test_books(client):
    resp = client.get("/books")
    assert resp.status_code == 200
EOF

pytest --cov=. --cov-report=term-missing

echo "Tedious manual process"
gunicorn app:app
curl http://localhost:8000/books `,

  'webframework-005-django-style-routes-and-template-system-': `echo "Decorator-based routing (Flask-style)"

python3 -m venv venv
source venv/bin/activate
pip3 install gunicorn webob parse jinja2

cat > api.py << EOF
import os

from jinja2 import Environment, FileSystemLoader
from parse import parse
from webob import Request, Response


class API:
    def __init__(self, templates_dir="templates"):
        self.routes = {}

        self.templates_env = Environment(
            loader=FileSystemLoader(os.path.abspath(templates_dir)),
            autoescape=select_autoescape(),
        )

    def template(self, template_name, context=None):
        return self.templates_env.get_template(template_name).render(**(context or {}))

    def route(self, path):
        def wrapper(handler):
            assert path not in self.routes, "Such route already exists."
            self.routes[path] = handler
            return handler
        return wrapper

    def add_route(self, path, handler):
        assert path not in self.routes, "Such route already exists."
        self.routes[path] = handler


from jinja2 import select_autoescape
EOF

mkdir -p templates
cat > templates/book_detail.html << EOF
<!DOCTYPE html>
<html>
  <head><title>{{ title }}</title></head>
  <body>
    <h1>{{ title }}</h1>
    <p>Author: {{ author }}</p>
    <p>Published: {{ published }}</p>
  </body>
</html>
EOF

cat > app.py << EOF
from api import API

app = API(templates_dir="templates")


@app.route("/books/{id:d}")
def book_detail(request, response, id):
    response.body = app.template(
        "book_detail.html",
        context={"id": id, "title": "Book #1", "author": "Ahnaf Nabil", "published": True},
    ).encode()


# Django-style route registration
app.add_route("/about", lambda request, response: setattr(response, "text", "About"))
EOF

gunicorn app:app
curl http://localhost:8000/books/id
echo /books/id`,

  'webframework-006-exception-handling-and-static-file-servi': `python3 -m venv venv
source venv/bin/activate
pip3 install gunicorn webob parse jinja2 whitenoise

cat > api.py << EOF
import os

from jinja2 import Environment, FileSystemLoader
from parse import parse
from webob import Request, Response
from whitenoise import WhiteNoise


class API:
    def __init__(self, templates_dir="templates", static_dir="static"):
        self.routes = {}
        self.exception_handlers = []

        self.templates_env = Environment(
            loader=FileSystemLoader(os.path.abspath(templates_dir)),
            autoescape=select_autoescape(),
        )

        self.wsgi_app = WhiteNoise(
            self.wsgi_app,
            root=os.path.abspath(static_dir),
            prefix="/static/",
        )

    def add_exception_handler(self, exception_handler):
        self.exception_handlers.append(exception_handler)

    def template(self, template_name, context=None):
        return self.templates_env.get_template(template_name).render(**(context or {}))

    def route(self, path):
        def wrapper(handler):
            assert path not in self.routes, "Such route already exists."
            self.routes[path] = handler
            return handler
        return wrapper

    def wsgi_app(self, environ, start_response):
        request = Request(environ)
        response = self.handle_request(request)
        return response(environ, start_response)

    def __call__(self, environ, start_response):
        return self.wsgi_app(environ, start_response)

    def handle_request(self, request):
        response = Response()
        try:
            handler, kwargs = self.find_handler(request_path=request.path)
            if handler is None:
                return self.default_response(response)
            handler(request, response, **kwargs)
        except Exception as exc:
            for handler in self.exception_handlers:
                handler(request, response, exc)
            if not self.exception_handlers:
                raise
        return response


from jinja2 import select_autoescape
EOF

mkdir -p static
cat > static/main.css << EOF
body { font-family: sans-serif; }
EOF

cat > app.py << EOF
from api import API

app = API(templates_dir="templates", static_dir="static")


def custom_exception_handler(request, response, exc):
    response.status_code = 500
    response.text = "Something went wrong, please try again later."


app.add_exception_handler(custom_exception_handler)


@app.route("/page")
def page_handler(req, resp):
    resp.body = app.template("page.html", context={"title": "My Page"}).encode()


@app.route("/error")
def error_handler(req, resp):
    raise ValueError("boom")
EOF

gunicorn app:app
curl http://localhost:8000/static/main.css

echo "the framework can handle exceptions and serve static files"`,

  'webframework-007-middleware-architecture-and-request-proc': `echo "Direct request handling (current approach)"

cat > middleware.py << EOF
class Middleware:
    def __init__(self, app):
        self.app = app

    def __call__(self, environ, start_response):
        request = Request(environ)
        response = self.process_request(request)
        if response is None:
            response = self.app(environ, start_response)
        return self.process_response(request, response)

    def process_request(self, request):
        return None

    def process_response(self, request, response):
        return response


class LoggingMiddleware(Middleware):
    def process_request(self, request):
        print(f"[LOG] {request.method} {request.path}")
        return None

    def process_response(self, request, response):
        response.headers["X-Frame-Options"] = "DENY"
        return response


class AuthenticationMiddleware(Middleware):
    def process_request(self, request):
        if request.path.startswith("/api") and not request.headers.get("Authorization"):
            response = Response(status=401)
            response.text = "Unauthorized"
            return response
        return None
EOF

cat > api.py << EOF
from middleware import Middleware


class API:
    def __init__(self):
        self.routes = {}
        self.middlewares = []

    def add_middleware(self, middleware_class):
        self.middlewares.append(middleware_class)

    def route(self, path):
        def wrapper(handler):
            assert path not in self.routes, "Such route already exists."
            self.routes[path] = handler
            return handler
        return wrapper

    def wsgi_app(self, environ, start_response):
        request = Request(environ)
        response = self.handle_request(request)
        return response(environ, start_response)

    def __call__(self, environ, start_response):
        app = self.wsgi_app
        for middleware_class in reversed(self.middlewares):
            app = middleware_class(app)
        return app(environ, start_response)
EOF

cat > app.py << EOF
from api import API
from middleware import AuthenticationMiddleware, LoggingMiddleware

app = API()

app.add_middleware(AuthenticationMiddleware)
app.add_middleware(LoggingMiddleware)


@app.route("/api/data")
def api_handler(request, response):
    response.text = "Sensitive data"
EOF

gunicorn app:app
curl http://localhost:8000/api/data`,

  'webframework-008-http-method-control-for-function-based-h': `cat > api.py << EOF
import inspect

from parse import parse
from webob import Request, Response


class API:
    def __init__(self):
        self.routes = {}

    def route(self, path, allowed_methods=None):
        def wrapper(handler):
            assert path not in self.routes, "Such route already exists."
            self.routes[path] = (handler, allowed_methods)
            return handler
        return wrapper

    def default_response(self, response):
        response.status_code = 404
        response.text = "Not found."

    def find_handler(self, request_path):
        for path, (handler, allowed_methods) in self.routes.items():
            parse_result = parse(path, request_path)
            if parse_result is not None:
                return handler, allowed_methods, parse_result.named
        return None, None, None

    def handle_request(self, request):
        response = Response()
        handler, allowed_methods, kwargs = self.find_handler(request_path=request.path)

        if handler is None:
            return self.default_response(response)

        if inspect.isclass(handler):
            method = getattr(handler, request.method.lower(), None)
            if method is None:
                response.status_code = 405
                response.text = "Method not allowed."
                return response
            method(request, response, **kwargs)
            return response

        if allowed_methods is not None and request.method not in allowed_methods:
            response.status_code = 405
            response.text = "Method not allowed."
            return response

        handler(request, response, **kwargs)
        return response
EOF

cat > app.py << EOF
from api import API

app = API()


@app.route("/books", allowed_methods=["GET", "POST"])
def books_handler(req, resp):
    resp.text = "List books"


@app.route("/books")
class BooksResource:
    def get(self, req, resp):
        resp.text = "List books"

    def post(self, req, resp):
        resp.text = "Create book"


@app.route("/authors", allowed_methods=["GET"])
def authors_handler(req, resp):
    resp.text = "List authors"
EOF

gunicorn app:app
curl http://localhost:8000/books

echo "the handler resolves to the getself method of the class"`,

  'webframework-009-custom-response-class-for-enhanced-devel': `echo "Template response - ugly and verbose"

cat > response.py << EOF
import json

from webob import Response as WebObResponse


class Response(WebObResponse):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

    @property
    def text(self):
        return self.body.decode("utf-8")

    @text.setter
    def text(self, value):
        self.body = value.encode("utf-8")
        self.content_type = "text/plain"

    @property
    def html(self):
        return self.body.decode("utf-8")

    @html.setter
    def html(self, value):
        self.body = value.encode("utf-8")
        self.content_type = "text/html"

    @property
    def json(self):
        return json.loads(self.body.decode("utf-8"))

    @json.setter
    def json(self, value):
        self.body = json.dumps(value).encode("utf-8")
        self.content_type = "application/json"
EOF

cat > api.py << EOF
from response import Response


class API:
    def __init__(self):
        self.routes = {}

    def route(self, path):
        def wrapper(handler):
            assert path not in self.routes, "Such route already exists."
            self.routes[path] = handler
            return handler
        return wrapper

    def wsgi_app(self, environ, start_response):
        request = Request(environ)
        response = self.handle_request(request)
        return response(environ, start_response)

    def __call__(self, environ, start_response):
        return self.wsgi_app(environ, start_response)

    def handle_request(self, request):
        response = Response()
        handler, kwargs = self.find_handler(request_path=request.path)
        if handler is None:
            response.status_code = 404
            response.text = "Not found."
            return response
        handler(request, response, **kwargs)
        return response
EOF

cat > app.py << EOF
from api import API

app = API()


@app.route("/template")
def template_handler(req, resp):
    resp.html = app.template("index.html", context={"name": "ImonFrame", "title": "Best Framework"})


@app.route("/json")
def json_handler(req, resp):
    resp.json = {"name": "data", "type": "JSON"}


@app.route("/text")
def text_handler(req, resp):
    resp.text = "Plain text"
EOF

gunicorn app:app
curl http://localhost:8000/json`,

  'webframework-010-professional-python-packaging-and-pypi-d': `echo "Framework only works in local development"
echo "Files scattered in project root"
echo "Users cannot install or use your framework"

mkdir imonframe
cd imonframe
mv api.py middleware.py response.py imonframe/
touch imonframe/__init__.py

cat > imonframe/__init__.py << EOF
from .api import API

__all__ = ["API"]
EOF

cat > setup.py << EOF
from setuptools import setup, find_packages

setup(
    name="imonframe",
    version="0.0.1",
    description="A lightweight WSGI web framework built from scratch",
    long_description=open("README.md").read(),
    long_description_content_type="text/markdown",
    packages=find_packages(),
    install_requires=[
        "webob",
        "parse",
        "jinja2",
        "whitenoise",
    ],
    python_requires=">=3.8",
    classifiers=[
        "Programming Language :: Python :: 3",
        "License :: OSI Approved :: MIT License",
    ],
)
EOF

cat > README.md << EOF
# ImonFrame

A lightweight WSGI web framework.

## Install

pip install imonframe

## Usage

from imonframe.api import API

app = API()

@app.route("/")
def index(request, response):
    response.text = "Hello, World!"
EOF

cat > MANIFEST.in << EOF
include README.md
recursive-include imonframe *.py
EOF

python3 setup.py sdist bdist_wheel
pip3 install twine
twine upload dist/*

pip install imonframe`,

  'webframework-011-building-a-complete-crud-web-application': `echo "Our framework is now globally accessible"
echo "But we haven't built a real application with it yet"

mkdir imonframe-webapp
cd imonframe-webapp
python3 -m venv venv
source venv/bin/activate
pip install imonframe

cat > app.py << EOF
from imonframe.api import API

app = API()

books = []
tokens = {"secret-token": "admin"}


class AuthMiddleware:
    def __init__(self, app):
        self.app = app

    def __call__(self, environ, start_response):
        request = Request(environ)
        token = request.headers.get("Authorization")
        if request.path.startswith("/books") and request.method != "GET":
            if token not in tokens:
                response = Response(status=401)
                response.text = "Unauthorized"
                return response(environ, start_response)
        return self.app(environ, start_response)


app.add_middleware(AuthMiddleware)


@app.route("/books")
def list_books(req, resp):
    resp.json = [{"id": b.id, "title": b.title} for b in books]


@app.route("/books", allowed_methods=["POST"])
def create_book(req, resp):
    payload = req.json
    book = Book(id=len(books) + 1, title=payload["title"])
    books.append(book)
    resp.json = {"id": book.id, "title": book.title}
    resp.status_code = 201


@app.route("/books/{id:d}", allowed_methods=["DELETE"])
def delete_book(req, resp, id):
    book = next((b for b in books if b.id == id), None)
    if book is None:
        resp.status_code = 404
        resp.text = "Not found."
        return
    books.remove(book)
    resp.text = "Deleted"
EOF

cat > models.py << EOF
class Book:
    def __init__(self, id, title):
        self.id = id
        self.title = title
EOF

python3 app.py
curl http://localhost:8000/books
curl -X POST http://localhost:8000/books -H "Authorization: secret-token" -d '{"title": "Building an ORM"}'
curl -X DELETE http://localhost:8000/books/1 -H "Authorization: secret-token"`,

  'merkle-001-merkle-tree-service': `git clone https://github.com/imon-labs/Merkle_tree_lab3.git
cd merkle-tree-service
npm install

cp .env.example .env

cat > .env << EOF
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=merkle
SCAN_INTERVAL=300000
SOURCE_DIR=./data
LOG_LEVEL=info
EOF

cat > server.js << EOF
const express = require('express');
const appConfig = require('./config/app');
const dbConfig = require('./config/database');
const schedulerService = require('./services/schedulerService');
const treeBuilderService = require('./services/treeBuilderService');
const dbSyncService = require('./services/dbSyncService');
const healthRoutes = require('./routes/health');

const app = express();

app.use(express.json());
app.use('/health', healthRoutes);

async function start() {
    await dbSyncService.init(dbConfig);
    await treeBuilderService.init(appConfig);
    await schedulerService.init(appConfig);

    schedulerService.start();

    app.listen(appConfig.port, () => {
        console.log(\`Merkle Tree Service listening on port \${appConfig.port}\`);
    });
}

start();

process.on('SIGTERM', async () => {
    schedulerService.stop();
    await dbSyncService.close();
    process.exit(0);
});
EOF

cat > services/treeBuilderService.js << EOF
const { buildMerkleTree } = require('../lib/merkleTree');
const { getFilesInDirectory, readDataBlocks } = require('../lib/fileUtils');
const { hashFile } = require('../lib/hashing');

async function init(appConfig) {
    config = appConfig;
}

async function buildTree() {
    const files = await getFilesInDirectory(config.sourceDir);
    const dataBlocks = await readDataBlocks(files);

    const leaves = await Promise.all(
        files.map(async (file) => await hashFile(file))
    );

    return buildMerkleTree(leaves);
}

module.exports = { init, buildTree };
EOF

cat > services/dbSyncService.js << EOF
async function getLatestRootHash() {
    const result = await db.query('SELECT root_hash FROM merkle_roots ORDER BY id DESC LIMIT 1');
    return result.rows.length ? result.rows[0].root_hash : null;
}

async function saveTree(rootHash, tree, fileCount) {
    if (rootHash === await getLatestRootHash()) {
        return false;
    }

    await db.query('BEGIN');
    await db.query(
        'INSERT INTO merkle_roots (root_hash, file_count, created_at) VALUES ($1, $2, NOW())',
        [rootHash, fileCount]
    );
    await db.query(
        'INSERT INTO merkle_tree_data (root_hash, tree_data) VALUES ($1, $2)',
        [rootHash, JSON.stringify(tree)]
    );
    await db.query('COMMIT');

    return true;
}

module.exports = { init, getLatestRootHash, saveTree };
EOF

cat > migrations/001_initial_schema.sql << EOF
CREATE TABLE IF NOT EXISTS merkle_roots (
    id SERIAL PRIMARY KEY,
    root_hash VARCHAR(64) NOT NULL,
    file_count INTEGER NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS merkle_tree_data (
    id SERIAL PRIMARY KEY,
    root_hash VARCHAR(64) NOT NULL,
    tree_data JSONB NOT NULL
);
EOF

node server.js`,

  'merkle-002-merkle-tree-service-with-caching': `git clone https://github.com/imon-labs/Merkle_tree_lab4.git
cd merkle-tree-service
npm install

cp .env.example .env

cat > .env << EOF
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=merkle
REDIS_URL=redis://localhost:6379
SCAN_INTERVAL=300000
SOURCE_DIR=./data
LOG_LEVEL=info
EOF

cat > services/redisService.js << EOF
const { createClient } = require('redis');

const CACHE_KEYS = {
    LATEST_ROOT_HASH: 'merkle:latest_root_hash',
    TREE_METADATA: 'merkle:tree_metadata:',
    BUILD_STATUS: 'merkle:build_status',
    HEALTH_CHECK: 'merkle:health_check'
};

let client = null;

async function init(appConfig) {
    client = createClient({ url: appConfig.redis.url });
    client.on('error', (err) => console.error('Redis error:', err));
    await client.connect();
}

async function get(key) {
    try {
        const value = await client.get(key);
        return value ? JSON.parse(value) : null;
    } catch (err) {
        console.error('Cache get failed, falling back to the database:', err);
        return null;
    }
}

async function set(key, value, ttlSeconds) {
    try {
        await client.set(key, JSON.stringify(value), { EX: ttlSeconds });
        return true;
    } catch (err) {
        console.error('Cache set failed:', err);
        return false;
    }
}

async function getLatestRootHash() {
    return await get(CACHE_KEYS.LATEST_ROOT_HASH);
}

async function setLatestRootHash(rootHash, metadata = {}) {
    const cacheData = {
        rootHash,
        timestamp: new Date().toISOString(),
        ...metadata
    };

    return await set(CACHE_KEYS.LATEST_ROOT_HASH, cacheData);
}

async function getTreeMetadata(rootHash) {
    const key = CACHE_KEYS.TREE_METADATA + rootHash;
    return await get(key);
}

async function setTreeMetadata(rootHash, metadata) {
    const key = CACHE_KEYS.TREE_METADATA + rootHash;
    const cacheData = {
        ...metadata,
        cachedAt: new Date().toISOString()
    };

    return await set(key, cacheData);
}

async function setBuildStatus(status) {
    return await set(CACHE_KEYS.BUILD_STATUS, status);
}

async function getBuildStatus() {
    return await get(CACHE_KEYS.BUILD_STATUS);
}

module.exports = {
    init,
    get,
    set,
    getLatestRootHash,
    setLatestRootHash,
    getTreeMetadata,
    setTreeMetadata,
    setBuildStatus,
    getBuildStatus
};
EOF

cat > services/dbSyncService.js << EOF
const redisService = require('./redisService');

async function getLatestRootHash() {
    // Cache-first read, fall back to the database on a miss
    const cached = await redisService.getLatestRootHash();
    if (cached) {
        return cached.rootHash;
    }

    const result = await db.query('SELECT root_hash FROM merkle_roots ORDER BY id DESC LIMIT 1');
    if (!result.rows.length) {
        return null;
    }

    const rootHash = result.rows[0].root_hash;
    await redisService.setLatestRootHash(rootHash);

    return rootHash;
}

async function saveTree(rootHash, tree, fileCount) {
    if (rootHash === await getLatestRootHash()) {
        return false;
    }

    await db.query('BEGIN');
    await db.query(
        'INSERT INTO merkle_roots (root_hash, file_count, created_at) VALUES ($1, $2, NOW())',
        [rootHash, fileCount]
    );
    await db.query(
        'INSERT INTO merkle_tree_data (root_hash, tree_data) VALUES ($1, $2)',
        [rootHash, JSON.stringify(tree)]
    );
    await db.query('COMMIT');

    // Write-through caching
    await redisService.setLatestRootHash(rootHash, { fileCount });

    return true;
}

module.exports = { init, getLatestRootHash, saveTree };
EOF

node server.js`,

  'merkle-004-merkle-proof-and-cli-tool-for-directorie': `mkdir merkle-tree
cd merkle-tree
npm init -y
npm install commander

echo "merkle-tree/"
echo "├── index.js"
echo "├── package.json"
echo "├── bin/"
echo "│   └── cli.js"
echo "└── lib/"
echo "    ├── hashing.js"
echo "    ├── fileUtils.js"
echo "    ├── merkleTree.js"
echo "    └── proof.js"

mkdir -p bin lib

cat > lib/hashing.js << EOF
const crypto = require('crypto');
const fs = require('fs');
const { promisify } = require('util');

const read = promisify(fs.read);

/**
 * Hash data using SHA-256
 * @param {string} data - Input data to hash
 * @returns {string} Hexadecimal hash string
 */
function hashData(data) {
    return crypto.createHash('sha256').update(data).digest('hex');
}

/**
 * Hash file contents using SHA-256
 * @param {string} filePath - Path to file
 * @returns {Promise<string>} Hexadecimal hash string
 */
async function hashFile(filePath) {
    const fd = await fs.promises.open(filePath, 'r');
    const hash = crypto.createHash('sha256');
    const buffer = Buffer.alloc(4096);

    try {
        let bytesRead;
        do {
            bytesRead = await fd.read(buffer, 0, buffer.length, null);
            if (bytesRead > 0) {
                hash.update(buffer.subarray(0, bytesRead));
            }
        } while (bytesRead > 0);
    } finally {
        await fd.close();
    }

    return hash.digest('hex');
}

module.exports = { hashData, hashFile };
EOF

cat > lib/fileUtils.js << EOF
const fs = require('fs');
const path = require('path');
const { promisify } = require('util');

const readdir = promisify(fs.readdir);
const stat = promisify(fs.stat);

/**
 * Recursively list every file under a directory
 */
async function getFilesInDirectory(dir) {
    const files = [];
    const entries = await readdir(dir);

    for (const entry of entries) {
        const fullPath = path.join(dir, entry);
        const stats = await stat(fullPath);

        if (stats.isDirectory()) {
            files.push(...await getFilesInDirectory(fullPath));
        } else {
            files.push(fullPath);
        }
    }

    return files;
}

/**
 * Read every file into a data block
 */
async function readDataBlocks(files) {
    const blocks = [];

    for (const file of files) {
        const data = await read(file, 'utf8');
        blocks.push({ file, data });
    }

    return blocks;
}

module.exports = { getFilesInDirectory, readDataBlocks };
EOF

cat > lib/merkleTree.js << EOF
const { hashData } = require('./hashing');

/**
 * Build a Merkle tree from a list of leaf hashes
 */
function buildMerkleTree(leaves) {
    if (leaves.length === 0) {
        return null;
    }

    let level = leaves.slice();

    while (level.length > 1) {
        const next = [];

        for (let i = 0; i < level.length; i += 2) {
            const left = level[i];
            const right = level[i + 1] !== undefined ? level[i + 1] : left;
            next.push(hashData(left + right));
        }

        level = next;
    }

    return {
        rootHash: level[0],
        levels: leaves.length
    };
}

module.exports = { buildMerkleTree };
EOF

cat > lib/proof.js << EOF
const { hashData } = require('./hashing');

/**
 * Generate a Merkle proof for a leaf
 */
function generateMerkleProof(leaves, targetIndex) {
    const proof = [];
    let level = leaves.slice();

    while (level.length > 1) {
        const isRight = targetIndex % 2 === 1;
        const siblingIndex = isRight ? targetIndex - 1 : targetIndex + 1;
        const sibling = level[siblingIndex] !== undefined ? level[siblingIndex] : level[targetIndex];

        proof.push({ hash: sibling, position: isRight ? 'left' : 'right' });

        const next = [];
        for (let i = 0; i < level.length; i += 2) {
            const left = level[i];
            const right = level[i + 1] !== undefined ? level[i + 1] : left;
            next.push(hashData(left + right));
        }

        level = next;
        targetIndex = Math.floor(targetIndex / 2);
    }

    return proof;
}

/**
 * Verify a leaf against its proof and the root hash
 */
function verifyMerkleProof(leafHash, proof, rootHash) {
    let current = leafHash;

    for (const step of proof) {
        current = step.position === 'left'
            ? hashData(step.hash + current)
            : hashData(current + step.hash);
    }

    return current === rootHash;
}

module.exports = { generateMerkleProof, verifyMerkleProof };
EOF

cat > bin/cli.js << EOF
#!/usr/bin/env node
const { program } = require('commander');
const { buildMerkleTree } = require('../lib/merkleTree');
const { generateMerkleProof, verifyMerkleProof } = require('../lib/proof');
const { getFilesInDirectory, readDataBlocks } = require('../lib/fileUtils');
const { hashData, hashFile } = require('../lib/hashing');

program
    .name('merkle-tree')
    .version('1.0.0')
    .description('Build a Merkle tree for a directory and prove file membership');

program
    .command('build <directory>')
    .description('Build the Merkle tree for a directory')
    .action(async (directory) => {
        const files = await getFilesInDirectory(directory);
        const leaves = await Promise.all(files.map((file) => hashFile(file)));
        const tree = buildMerkleTree(leaves);

        console.log(JSON.stringify({ rootHash: tree.rootHash, fileCount: files.length }, null, 2));
    });

program
    .command('prove <directory> <file>')
    .description('Generate a Merkle proof for a file')
    .action(async (directory, file) => {
        const files = await getFilesInDirectory(directory);
        const leaves = await Promise.all(files.map((f) => hashFile(f)));
        const tree = buildMerkleTree(leaves);
        const index = files.indexOf(file);

        const proof = generateMerkleProof(leaves, index);

        console.log(JSON.stringify({ rootHash: tree.rootHash, proof }, null, 2));
    });

program.parse(process.argv);
EOF

chmod +x bin/cli.js
node bin/cli.js build ./data`,

  'fullstack-001-running-a-fullstack-app-using-docker-com': `mkdir -p /my-fullstack-app
cd /my-fullstack-app
mkdir backend frontend

echo "/my-fullstack-app"
echo "|-- /backend"
echo "|-- /frontend"
echo "|-- docker-compose.yml"

cat > backend/index.js << EOF
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello from the backend' });
});

app.get('/users', (req, res) => {
  res.json([{ id: 1, username: 'sabbir', email: 'sabbir@example.com' }]);
});

app.post('/users', (req, res) => {
  res.status(201).json(req.body);
});

app.listen(PORT, () => {
  console.log(\`Backend listening on port \${PORT}\`);
});
EOF

cat > backend/package.json << EOF
{
  "name": "fullstack-backend",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "start": "node index.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.18.2"
  }
}
EOF

cat > backend/Dockerfile << EOF
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 4000
CMD ["npm", "start"]
EOF

npm create-react-app frontend .

cat > frontend/Dockerfile << EOF
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
EOF

cat > docker-compose.yml << EOF
services:
  backend:
    build: ./backend
    container_name: fullstack-backend
    ports:
      - "4000:4000"
    environment:
      REACT_APP_API_BASE_URL: http://localhost:4000
    networks:
      - fullstack-network

  frontend:
    build: ./frontend
    container_name: fullstack-frontend
    ports:
      - "3000:3000"
    environment:
      REACT_APP_API_BASE_URL: http://backend:4000
    depends_on:
      - backend
    networks:
      - fullstack-network

networks:
  fullstack-network:
    driver: bridge
EOF

docker-compose up --build
docker-compose ps`,

  'fullstack-002-deploy-a-full-stack-app-on-amazon-eks': `aws configure

mkdir -p /my-fullstack-app
cd /my-fullstack-app
mkdir backend frontend Manifests

echo "/my-fullstack-app"
echo "|-- /backend"
echo "|-- /frontend"
echo "|-- /Manifests"
echo "|-- Makefile"

cat > backend/index.js << EOF
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello from the backend' });
});

app.get('/users', (req, res) => {
  res.json([{ id: 1, username: 'sabbir', email: 'sabbir@example.com' }]);
});

app.post('/users', (req, res) => {
  res.status(201).json(req.body);
});

app.listen(PORT, () => {
  console.log(\`Backend listening on port \${PORT}\`);
});
EOF

cat > backend/Dockerfile << EOF
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 4000
CMD ["npm", "start"]
EOF

npm create-react-app frontend .

cat > frontend/Dockerfile << EOF
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
EOF

cat > Makefile << EOF
DOCKERHUB_USERNAME ?= yourusername

.PHONY: build push

build:
	docker build -t $(DOCKERHUB_USERNAME)/fullstack-backend:latest ./backend
	docker build -t $(DOCKERHUB_USERNAME)/fullstack-frontend:latest ./frontend

push: build
	docker push $(DOCKERHUB_USERNAME)/fullstack-backend:latest
	docker push $(DOCKERHUB_USERNAME)/fullstack-frontend:latest
EOF

make build
make push

cat > Manifests/backend-deployment.yaml << EOF
apiVersion: apps/v1
kind: Deployment
metadata:
  name: fullstack-backend
spec:
  replicas: 2
  selector:
    matchLabels:
      app: fullstack-backend
  template:
    metadata:
      labels:
        app: fullstack-backend
    spec:
      containers:
        - name: backend
          image: yourusername/fullstack-backend:latest
          ports:
            - containerPort: 4000
EOF

cat > Manifests/backend-service.yaml << EOF
apiVersion: v1
kind: Service
metadata:
  name: fullstack-backend
spec:
  type: LoadBalancer
  selector:
    app: fullstack-backend
  ports:
    - port: 4000
      targetPort: 4000
EOF

cat > Manifests/frontend-deployment.yaml << EOF
apiVersion: apps/v1
kind: Deployment
metadata:
  name: fullstack-frontend
spec:
  replicas: 2
  selector:
    matchLabels:
      app: fullstack-frontend
  template:
    metadata:
      labels:
        app: fullstack-frontend
    spec:
      containers:
        - name: frontend
          image: yourusername/fullstack-frontend:latest
          ports:
            - containerPort: 3000
EOF

cat > Manifests/frontend-service.yaml << EOF
apiVersion: v1
kind: Service
metadata:
  name: fullstack-frontend
spec:
  type: LoadBalancer
  selector:
    app: fullstack-frontend
  ports:
    - port: 3000
      targetPort: 3000
EOF

aws eks create-cluster --name fullstack-cluster --role-arn <role-arn> --resources-vpc-config vpcId=<vpc-id>,subnetIds=<subnet-ids> --ssh-access --no-public-ssh

aws eks update-kubeconfig --name fullstack-cluster
kubectl apply -f Manifests/
kubectl get all`,

  'fullstack-004-dockerize-react-node-js-app-with-makefil': `mkdir Full-stack-app
cd Full-stack-app
mkdir -p .github/workflows backend frontend

echo "Full-stack-app"
echo "|- .github"
echo "|   |- workflows"
echo "|       |- backend-build-push.yml"
echo "|       |- frontend-build-push.yml"
echo "|- backend"
echo "|   |- index.js"
echo "|   |- package.json"
echo "|   |- Dockerfile"
echo "|- frontend"
echo "|   |- public"
echo "|   |- src"
echo "|   |- package.json"
echo "|   |- Dockerfile"
echo "|- Makefile"

cat > backend/index.js << EOF
const express = require('express');
const os = require('os');
const cors = require('cors');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: \`Hello from the backend running on \${os.hostname()}\` });
});

app.listen(PORT, () => {
  console.log(\`Backend listening on port \${PORT}\`);
});
EOF

cat > backend/package.json << EOF
{
  "name": "fullstack-backend",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "start": "node index.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.18.2"
  }
}
EOF

cat > backend/Dockerfile << EOF
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 4000
CMD ["npm", "start"]
EOF

npm create-react-app frontend .

cat > frontend/Dockerfile << EOF
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
EOF

cat > Makefile << EOF
DOCKERHUB_USERNAME ?= yourusername

.PHONY: build push

build:
	docker build -t $(DOCKERHUB_USERNAME)/fullstack-backend:latest ./backend
	docker build -t $(DOCKERHUB_USERNAME)/fullstack-frontend:latest ./frontend

push: build
	docker push $(DOCKERHUB_USERNAME)/fullstack-backend:latest
	docker push $(DOCKERHUB_USERNAME)/fullstack-frontend:latest
EOF

cat > .github/workflows/backend-build-push.yml << EOF
name: Backend Build and Push

on:
  push:
    branches:
      - main
    paths:
      - 'backend/**'

jobs:
  build-and-push:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3

      - name: Login to DockerHub
        uses: docker/login-action@v3
        with:
          username: \${{ secrets.DOCKERHUB_USERNAME }}
          password: \${{ secrets.DOCKERHUB_TOKEN }}

      - name: Build and push the backend image
        uses: docker/build-push-action@v5
        with:
          context: ./backend
          push: true
          tags: \${{ secrets.DOCKERHUB_USERNAME }}/fullstack-backend:latest
EOF

cat > .github/workflows/frontend-build-push.yml << EOF
name: Frontend Build and Push

on:
  push:
    branches:
      - main
    paths:
      - 'frontend/**'

jobs:
  build-and-push:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3

      - name: Login to DockerHub
        uses: docker/login-action@v3
        with:
          username: \${{ secrets.DOCKERHUB_USERNAME }}
          password: \${{ secrets.DOCKERHUB_TOKEN }}

      - name: Build and push the frontend image
        uses: docker/build-push-action@v5
        with:
          context: ./frontend
          push: true
          tags: \${{ secrets.DOCKERHUB_USERNAME }}/fullstack-frontend:latest
EOF

ls -R .github`,

  'fullstack-005-dockerize-a-basic-full-stack-application': `mkdir Full-stack-app
cd Full-stack-app
mkdir backend frontend

echo "Full-stack-app"
echo "|- backend"
echo "|   |- index.js"
echo "|   |- package.json"
echo "|   |- Dockerfile"
echo "|- frontend"
echo "|   |- public"
echo "|   |- src"
echo "|   |- package.json"
echo "|   |- Dockerfile"
echo "|- Makefile"

cd backend
npm init -y
npm install express cors

cat > index.js << EOF
const express = require('express');
const os = require('os');
const cors = require('cors');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: \`Hello from the backend running on \${os.hostname()}\` });
});

app.get('/users', (req, res) => {
  res.json([{ id: 1, username: 'sabbir', email: 'sabbir@example.com' }]);
});

app.post('/users', (req, res) => {
  res.status(201).json(req.body);
});

app.listen(PORT, () => {
  console.log(\`Backend listening on port \${PORT}\`);
});
EOF

cat > Dockerfile << EOF
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 4000
CMD ["npm", "start"]
EOF

cd ..
cd frontend
npm create-react-app .

cat > Dockerfile << EOF
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
EOF

cd ..
find . -maxdepth 2 -name Dockerfile -o -maxdepth 2 -name "index.js" -o -maxdepth 2 -name "package.json" | sort`,

  'nodejs-152-express-service-listens-on-a-port': `mkdir node-app-1
cd node-app-1
npm init -y
npm install express mysql

cat > index.js << EOF
const express = require('express');
const mysql = require('mysql');

const app = express();
const port = process.env.PORT;

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ message: \`Hello, from Node App on PORT: \${port} !\` });
});

app.listen(port, () => {
  console.log(\`App running on port :\${port}\`);
});
EOF

export PORT=3001
node index.js`,

  'nodejs-153-nginx-stream-block-for-tcp-balancing': `mkdir Nginx
cd Nginx

cat > nginx.conf << EOF
events {}

stream {
    upstream nodejs_backend {
        server 10.0.1.10:3001;
        server 10.0.1.11:3002;
    }

    server {
        listen 80;

        proxy_pass nodejs_backend;

        # Enable TCP load balancing
        proxy_connect_timeout 1s;
        proxy_timeout 3s;
    }
}
EOF

cat > Dockerfile << EOF
FROM nginx:latest
COPY nginx.conf /etc/nginx/nginx.conf
EOF

docker build -t custom-nginx .
docker run -d -p 80:80 --name my_nginx custom-nginx

curl http://localhost`,

  'nodejs-154-nginx-in-a-container': `mkdir Nginx
cd Nginx

cat > nginx.conf << EOF
events {}

http {
    server {
        listen 80;

        location / {
            proxy_pass http://10.0.1.10:3001;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
        }
    }
}
EOF

cat > Dockerfile << EOF
FROM nginx:latest
COPY nginx.conf /etc/nginx/nginx.conf
EOF

docker build -t custom-nginx .
docker run -d -p 80:80 --name my_nginx custom-nginx

docker ps
curl http://localhost`,
};

export function nodeAnswer(entry) {
  const id = String(entry && entry.id ? entry.id : '');
  return NODE_ANSWERS[id] || '';
}

export { NODE_ANSWERS };

export default { nodeAnswer, NODE_ANSWERS };
