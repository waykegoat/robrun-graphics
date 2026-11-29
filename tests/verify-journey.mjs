import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

async function testFullUserJourney() {
  console.log('[STEP 1/5] Launching backend server on port 3007...');
  const server = spawn('node', ['server/index.js'], {
    cwd: projectRoot,
    env: { ...process.env, PORT: '3007' },
    stdio: 'pipe',
  });

  server.stdout.on('data', (d) => process.stdout.write(`[SERVER] ${d}`));
  server.stderr.on('data', (d) => process.stderr.write(`[SERVER ERR] ${d}`));

  for (let i = 0; i < 25; i++) {
    try {
      const res = await fetch('http://127.0.0.1:3007/api/health');
      if (res.ok) {
        console.log('[STEP 2/5] Server healthy.');
        break;
      }
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  try {
    console.log('[STEP 3/5] Testing 1: User Registration...');
    const testUsername = `user_${Date.now().toString().slice(-4)}`;
    const regRes = await fetch('http://127.0.0.1:3007/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: testUsername,
        email: `${testUsername}@journey.gg`,
        password: 'password123',
      }),
    });
    if (!regRes.ok) throw new Error(`Reg failed: ${await regRes.text()}`);
    const reg = await regRes.json();
    console.log(`✓ Registered ${reg.user.username} with starting plan: ${reg.user.plan}`);
    if (reg.user.plan !== 'FREE') throw new Error('Expected new user to be FREE');

    console.log('[STEP 4/5] Testing 2: Checkout with Auto-Activation...');
    const checkoutRes = await fetch('http://127.0.0.1:3007/api/orders/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: testUsername,
        plan: 'SYNDICATE_LIFETIME',
        paymentMethod: 'Card / SBP',
        autoActivate: true,
        hwid: 'HWID-CLIENT-AUTO-99',
      }),
    });
    if (!checkoutRes.ok) throw new Error(`Checkout failed: ${await checkoutRes.text()}`);
    const checkout = await checkoutRes.json();
    console.log(`✓ Order ${checkout.order.id} paid. Code issued: ${checkout.licenseCode}`);
    console.log(`✓ Auto-activated: ${checkout.autoActivated}, Upgraded User Plan: ${checkout.user.plan}`);
    if (checkout.user.plan !== 'LIFETIME') throw new Error('Expected user plan to become LIFETIME');

    console.log('[STEP 5/5] Testing 3: Launcher Handshake with new user credentials & HWID...');
    const authRes = await fetch('http://127.0.0.1:3007/api/launcher/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: checkout.licenseCode,
        hwid: 'HWID-CLIENT-AUTO-99',
      }),
    });
    if (!authRes.ok) throw new Error(`Launcher auth failed: ${await authRes.text()}`);
    const auth = await authRes.json();
    console.log(`✓ Launcher handshake verified: authorized=${auth.authorized}, owner=${auth.owner}, plan=${auth.plan}`);
    if (!auth.authorized) throw new Error('Launcher auth should be true');

    console.log('\n>>> COMPLETE USER JOURNEY VERIFIED SUCCESSFULLY! <<<\n');
  } finally {
    server.kill();
  }
}

testFullUserJourney().catch((err) => {
  console.error('Test journey failed:', err);
  process.exit(1);
});
