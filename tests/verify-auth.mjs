import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

async function testSuite() {
  console.log('[1/4] Starting server on port 3006...');
  const server = spawn('node', ['server/index.js'], {
    cwd: projectRoot,
    env: { ...process.env, PORT: '3006' },
    stdio: 'pipe',
  });

  server.stdout.on('data', (d) => process.stdout.write(`[SERVER] ${d}`));
  server.stderr.on('data', (d) => process.stderr.write(`[SERVER ERR] ${d}`));

  // Wait for health check
  for (let i = 0; i < 25; i++) {
    try {
      const res = await fetch('http://127.0.0.1:3006/api/health');
      if (res.ok) {
        console.log('[2/4] Server is healthy.');
        break;
      }
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  try {
    console.log('[3/4] Testing Auth API Endpoints...');
    // A. Login with seeded demo user
    const loginRes = await fetch('http://127.0.0.1:3006/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login: 'waykegoat', password: 'robrun2026' }),
    });
    if (!loginRes.ok) throw new Error(`Login failed: ${loginRes.status} ${await loginRes.text()}`);
    const loginData = await loginRes.json();
    console.log('✓ Demo Login Success:', loginData.user.username, 'Plan:', loginData.user.plan);
    if (loginData.user.plan !== 'LIFETIME') throw new Error('Expected LIFETIME plan');

    // B. Verify /api/auth/me with Bearer token
    const meRes = await fetch('http://127.0.0.1:3006/api/auth/me', {
      headers: { Authorization: `Bearer ${loginData.token}` },
    });
    if (!meRes.ok) throw new Error(`/api/auth/me failed: ${meRes.status}`);
    const meData = await meRes.json();
    console.log('✓ Session Verification (/api/auth/me):', meData.user.email);

    // C. Register new unique user
    const testUsername = `noir_pilot_${Date.now().toString().slice(-4)}`;
    const regRes = await fetch('http://127.0.0.1:3006/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: testUsername,
        email: `${testUsername}@robrun.gg`,
        password: 'secure_password_99',
        discord_tag: `${testUsername}#9999`,
      }),
    });
    if (!regRes.ok) throw new Error(`Registration failed: ${regRes.status} ${await regRes.text()}`);
    const regData = await regRes.json();
    console.log('✓ Registration Success:', regData.user.username, 'Plan:', regData.user.plan);
    if (regData.user.plan !== 'FREE') throw new Error('Expected FREE plan for new user');

    // D. Redeem Key for newly registered user
    const redeemRes = await fetch('http://127.0.0.1:3006/api/keys/redeem', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: 'RRG-PRO-2026-DEMO',
        username: testUsername,
        hwid: 'HWID-TEST-SUITE-001',
      }),
    });
    if (!redeemRes.ok) throw new Error(`Redeem failed: ${redeemRes.status} ${await redeemRes.text()}`);
    const redeemData = await redeemRes.json();
    console.log('✓ Key Redemption in Cabinet:', redeemData.plan);

    // E. Test Launcher Handshake
    const manifestRes = await fetch('http://127.0.0.1:3006/api/launcher/manifest.json');
    if (!manifestRes.ok) throw new Error('Manifest endpoint failed');
    const manifest = await manifestRes.json();
    console.log('✓ Launcher Manifest:', manifest.launcherVersion, `Packages count: ${manifest.packages.length}`);

    // F. Logout
    const logoutRes = await fetch('http://127.0.0.1:3006/api/auth/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${regData.token}` },
    });
    console.log('✓ Logout endpoint:', logoutRes.status);

    console.log('\n[4/4] ALL AUTH & CABINET TESTS PASSED SUCCESSFULLY! ✓\n');
  } finally {
    server.kill();
  }
}

testSuite().catch((err) => {
  console.error('Test Suite Failed:', err);
  process.exit(1);
});
