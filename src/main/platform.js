'use strict';

const os = require('node:os');
const path = require('node:path');

/**
 * Resolve the per-user state/backup directory for ag-vario across platforms.
 */
function getDefaultStateDir({
  platform = process.platform,
  env = process.env,
  homedir = os.homedir()
} = {}) {
  if (platform === 'win32') {
    const base = env.LOCALAPPDATA || env.APPDATA || path.join(homedir, 'AppData', 'Local');
    return path.join(base, 'ag-vario');
  }
  if (platform === 'darwin') {
    return path.join(homedir, 'Library', 'Application Support', 'ag-vario');
  }
  const xdgData = env.XDG_DATA_HOME || path.join(homedir, '.local', 'share');
  return path.join(xdgData, 'ag-vario');
}

module.exports = {
  getDefaultStateDir
};
