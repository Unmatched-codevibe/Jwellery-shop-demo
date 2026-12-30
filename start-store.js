import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectDir = path.dirname(fileURLToPath(import.meta.url));

function getFreePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close((error) => error ? reject(error) : resolve(port));
    });
  });
}

function waitForServer(port, server) {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const check = () => {
      if (server.exitCode !== null) return reject(new Error('The store server stopped before it was ready.'));
      fetch(`http://127.0.0.1:${port}/api/products`).then((response) => {
        if (!response.ok) throw new Error(`Server returned ${response.status}`);
        resolve();
      }).catch(() => {
        if (Date.now() - started > 10000) return reject(new Error('The store server did not respond within 10 seconds.'));
        setTimeout(check, 250);
      });
    };
    check();
  });
}

const port = await getFreePort();
const server = spawn(process.execPath, ['server.js'], {
  cwd: projectDir,
  env: { ...process.env, NODE_ENV: 'production', PORT: String(port) },
  stdio: 'inherit',
});

try {
  await waitForServer(port, server);
  const url = `http://127.0.0.1:${port}`;
  console.log(`Mahalakshmi Jewellers is running at ${url}`);
  if (process.argv.includes('--open')) {
    const [command, args] = process.platform === 'win32' ? ['cmd.exe', ['/c', 'start', '', url]] : [process.platform === 'darwin' ? 'open' : 'xdg-open', [url]];
    const browser = spawn(command, args, { detached: true, stdio: 'ignore' });
    browser.on('error', () => {});
    browser.unref();
  }
} catch (error) {
  server.kill();
  console.error(error.message);
  process.exitCode = 1;
}
