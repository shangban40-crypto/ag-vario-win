'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const { getDefaultStateDir } = require('../src/main/platform');
const { toSqliteFileUri, openReadOnlyDb } = require('../src/main/sqlite-reader');
const { detectDefaultTargetAsar } = require('../scripts/install');

test('platform: getDefaultStateDir resolves Windows, macOS, and Linux paths', () => {
  assert.equal(
    getDefaultStateDir({
      platform: 'win32',
      env: { LOCALAPPDATA: 'C:\\Users\\Alice\\AppData\\Local' },
      homedir: 'C:\\Users\\Alice'
    }),
    path.join('C:\\Users\\Alice\\AppData\\Local', 'ag-vario')
  );
  assert.equal(
    getDefaultStateDir({
      platform: 'win32',
      env: { APPDATA: 'C:\\Users\\Alice\\AppData\\Roaming' },
      homedir: 'C:\\Users\\Alice'
    }),
    path.join('C:\\Users\\Alice\\AppData\\Roaming', 'ag-vario')
  );
  assert.equal(
    getDefaultStateDir({
      platform: 'darwin',
      env: {},
      homedir: '/Users/alice'
    }),
    path.join('/Users/alice', 'Library', 'Application Support', 'ag-vario')
  );
  assert.equal(
    getDefaultStateDir({
      platform: 'linux',
      env: { XDG_DATA_HOME: '/home/alice/.data' },
      homedir: '/home/alice'
    }),
    path.join('/home/alice/.data', 'ag-vario')
  );
});

test('sqlite-reader: toSqliteFileUri produces valid file:/// URI for paths with spaces', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agv-win-sqlite-'));
  const dbPath = path.join(tmpDir, 'dir with space', 'sample.db');
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  try {
    const dbW = new DatabaseSync(dbPath);
    dbW.exec('CREATE TABLE items (val INTEGER); INSERT INTO items VALUES (99);');
    dbW.close();

    const uri = toSqliteFileUri(dbPath, true);
    assert.ok(uri.startsWith('file:///'), `Expected file:/// URI, got: ${uri}`);
    assert.ok(uri.endsWith('?mode=ro&immutable=1'));

    const dbR = openReadOnlyDb(dbPath);
    try {
      const row = dbR.prepare('SELECT val FROM items').get();
      assert.equal(row.val, 99);
    } finally {
      dbR.close();
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('install: detectDefaultTargetAsar finds Windows Antigravity via env or registry', () => {
  const expectedEnvAsar = path.win32.resolve('D:\\Custom\\Antigravity\\resources\\app.asar');
  const fromEnv = detectDefaultTargetAsar({
    platform: 'win32',
    env: { ANTIGRAVITY_INSTALL_DIR: 'D:\\Custom\\Antigravity', LOCALAPPDATA: 'C:\\Users\\A\\AppData\\Local' },
    homedir: 'C:\\Users\\A',
    fsImpl: { existsSync: (p) => path.win32.resolve(p) === expectedEnvAsar },
    execFileSyncFn: () => ''
  });
  assert.equal(fromEnv, expectedEnvAsar);

  const expectedRegAsar = path.win32.resolve('E:\\Apps\\Antigravity\\resources\\app.asar');
  const fromReg = detectDefaultTargetAsar({
    platform: 'win32',
    env: { LOCALAPPDATA: 'C:\\Users\\A\\AppData\\Local' },
    homedir: 'C:\\Users\\A',
    fsImpl: { existsSync: (p) => path.win32.resolve(p) === expectedRegAsar },
    execFileSyncFn: () =>
      '    DisplayIcon    REG_SZ    "E:\\Apps\\Antigravity\\Antigravity.exe",0\r\n'
  });
  assert.equal(fromReg, expectedRegAsar);
});
