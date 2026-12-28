
const { STANDARD_FIELD_GRID, STANDARD_DELIVERY_CARDS, resolveBallFromGrid } = require('./engine/scoring');
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const app = express();

let isShuttingDown = false;
function scheduleGracefulShutdown(origin, err) {
  if (isShuttingDown) return;
  isShuttingDown = true;
  console.error(`[FATAL ERROR] Scheduling graceful shutdown due to ${origin}:`, err && err.stack ? err.stack : err);
  setTimeout(() => {
    try {
      if (typeof server !== 'undefined' && server && server.close) server.close();
    } catch (e) {}
    process.exit(1);
  }, 1000);
}

process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err && err.stack ? err.stack : err);
  scheduleGracefulShutdown('uncaughtException', err);
});
process.on('unhandledRejection', (reason, promise) => {
  console.error('[UNHANDLED REJECTION]', reason && reason.stack ? reason.stack : reason);
  scheduleGracefulShutdown('unhandledRejection', reason);
});

function safeHandler(socket, eventName, fn) {
  return function(...args) {
    try {
      return fn(...args);
    } catch (err) {
      console.error(`[Socket Error] ${eventName} on ${socket ? socket.id : 'unknown'}:`, err);
    }
  };
}


// Cryptographic session management with mandatory environment secret and token expiry
let SESSION_SECRET = process.env.SESSION_SECRET;
if (!SESSION_SECRET || typeof SESSION_SECRET !== 'string' || SESSION_SECRET.trim() === '') {
  const secretPath = path.join(__dirname, 'data', '.session_secret');
  if (fs.existsSync(secretPath)) {
    try {
      const persisted = fs.readFileSync(secretPath, 'utf8').trim();
      if (persisted.length >= 32) {
        SESSION_SECRET = persisted;
      }
    } catch (e) {
      console.warn('[Security Notice] Could not read persisted secret:', e.message);
    }
  }
  if (!SESSION_SECRET) {
    SESSION_SECRET = crypto.randomBytes(32).toString('hex');
    try {
      const dir = path.join(__dirname, 'data');
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(secretPath, SESSION_SECRET, { encoding: 'utf8' });
      console.log('[Security Notice] Saved persistent SESSION_SECRET to data/.session_secret');
    } catch (e) {
      console.warn('[Security Notice] Could not persist secret to file:', e.message);
    }
  }
}

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24-hour token expiration
const revokedTokens = new Set(); // Revoked session token registry

function generateSessionToken(uid) {
  const timestamp = Date.now();
  const signature = crypto.createHmac('sha256', SESSION_SECRET).update(`${uid}:${timestamp}`).digest('hex');
  return `${uid}.${timestamp}.${signature}`;
}

function verifySessionToken(uid, token) {
  if (!token || typeof token !== 'string') return false;
  if (revokedTokens.has(token)) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [tUid, tTimeStr, tSig] = parts;
  if (tUid !== String(uid)) return false;

  const tTime = parseInt(tTimeStr, 10);
  if (isNaN(tTime)) return false;
  const now = Date.now();
  // Expiration validation (24 hours TTL, max 60s future drift)
  if (now - tTime > TOKEN_TTL_MS || tTime > now + 60000) {
    return false;
  }

  // Constant-time cryptographic comparison against timing side-channel attacks
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(`${tUid}:${tTimeStr}`).digest('hex');
  try {
    const a = Buffer.from(tSig, 'hex');
    const b = Buffer.from(expectedSig, 'hex');
    if (a.length !== b.length || a.length === 0) return false;
    return crypto.timingSafeEqual(a, b);
  } catch (e) {
    return false;
  }
}

function revokeSessionToken(token) {
  if (token && typeof token === 'string') {
    revokedTokens.add(token);
  }
}

// Restricted CORS configuration for approved production, local dev & mobile environments
// Strict exact-match CORS configuration (O12)
const defaultOrigins = [
  'https://lockdown-cricket.onrender.com',
  'http://localhost:3000',
  'http://localhost:5000',
  'http://localhost:5055',
  'http://localhost:5058',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5000'
];
const envOrigins = (process.env.ALLOWED_ORIGINS || '').split(',').map(o => o.trim()).filter(Boolean);
const allowedOrigins = new Set([...defaultOrigins, ...envOrigins]);

function isOriginAllowed(origin) {
  if (!origin || origin === 'null' || origin.startsWith('file://')) {
    return true; // Android WebView local assets / null origin
  }
  const clean = origin.replace(/\/+$/, '');
  return allowedOrigins.has(clean) || allowedOrigins.has(origin);
}

// Strict, security-hardened CORS middleware
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (!origin) {
    return next(); // Native mobile client, direct server request (no Origin header)
  }
  const clean = origin.replace(/\/+$/, '');
  const isWhitelisted = allowedOrigins.has(clean) || allowedOrigins.has(origin);
  const isVerifiedLocalAsset = (origin === 'null' || origin.startsWith('file://')) && req.headers['entity'] === 'ed0t4n$3!';

  if (isWhitelisted) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, entity, Accept');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    return next();
  }

  if (isVerifiedLocalAsset) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    // Explicitly omit Access-Control-Allow-Credentials for null/file origins to prevent credential leakage
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, entity, Accept');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    return next();
  }

  // Untrusted origin: reject immediately
  if (req.method === 'OPTIONS') {
    return res.status(403).end('CORS policy: Origin not allowed');
  }
  return res.status(403).json({ error: 'CORS policy: Origin not allowed: ' + origin });
});

app.use(express.json());
app.use((req, res, next) => {
  console.log(`[HTTP ${req.method}] ${req.url}`);
  next();
});

// Serve web frontend assets (active_game_assets takes precedence over public)
const zlib = require('zlib');
const _activeAssetsDir = fs.existsSync(path.join(__dirname, 'active_game_assets'))
  ? path.join(__dirname, 'active_game_assets')
  : path.join(__dirname, '..', 'active_game_assets');
const _publicAssetsDir = fs.existsSync(path.join(__dirname, 'public'))
  ? path.join(__dirname, 'public')
  : path.join(__dirname, '..', 'public');
const _gzipCache = new Map();
const _gzipMime = {
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  const reqPath = (req.path || '/');
  if (reqPath.startsWith('/ldsocket') || reqPath.startsWith('/services') || reqPath === '/health' || reqPath === '/download') return next();
  const accept = String(req.headers['accept-encoding'] || '');
  if (!accept.includes('gzip')) return next();
  const rel = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
  const ext = path.extname(rel).toLowerCase();
  if (!_gzipMime[ext]) return next();
  let filePath = null;
  for (const dir of [_activeAssetsDir, _publicAssetsDir]) {
    const candidate = path.resolve(dir, rel);
    if (!candidate.startsWith(path.resolve(dir) + path.sep)) continue;
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) { filePath = candidate; break; }
  }
  if (!filePath) return next();
  try {
    let entry = _gzipCache.get(filePath);
    if (!entry) {
      const gz = zlib.gzipSync(fs.readFileSync(filePath));
      entry = { gz };
      if (_gzipCache.size < 120) _gzipCache.set(filePath, entry);
    }
    res.setHeader('Content-Type', _gzipMime[ext]);
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Vary', 'Accept-Encoding');
    res.setHeader('Cache-Control', rel === 'index.html' ? 'no-cache' : 'public, max-age=3600');
    res.setHeader('Content-Length', String(entry.gz.length));
    if (req.method === 'HEAD') return res.end();
    return res.end(entry.gz);
  } catch (e) {
    return next();
  }
});

app.use(express.static(_activeAssetsDir, { maxAge: '1h' }));
app.use(express.static(_publicAssetsDir, { maxAge: '1h' }));

app.get('/', (req, res) => {
  const indexHtml = path.join(_activeAssetsDir, 'index.html');
  if (fs.existsSync(indexHtml)) {
    res.setHeader('Cache-Control', 'no-cache');
    return res.sendFile(indexHtml);
  }
  res.send('🏏 Lockdown Cricket Live Game Server is Running Online!');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'lockdown-cricket', version: '3.5' });
});

app.get('/download', (req, res) => {
  const apkPath = process.env.APK_PATH || path.join(__dirname, 'Lockdown_Cricket_Revived.apk');
  const fallbackPath = path.join(__dirname, '..', 'Lockdown_Cricket_Revived.apk');
  const finalPath = fs.existsSync(apkPath) ? apkPath : (fs.existsSync(fallbackPath) ? fallbackPath : null);
  if (finalPath) {
    res.download(finalPath, "Lockdown_Cricket_Revived.apk");
  } else {
    res.status(404).json({ error: 'File not found' });
  }
});

// Load static master & translation feeds
const dataDir = path.join(__dirname, 'data');

// R3: Fail-fast validation at server startup for mandatory default teams (1, 1105, 1106)
const squadsDir = path.join(dataDir, 'squads');
const mandatoryTeams = [1, 1105, 1106];
for (const tid of mandatoryTeams) {
  const sqFile = path.join(squadsDir, `squad_1_${tid}.json`);
  if (!fs.existsSync(sqFile)) {
    const errMsg = `[FATAL STARTUP ERROR] Mandatory squad file missing for default team ${tid}: ${sqFile}`;
    console.error(errMsg);
    throw new Error(errMsg);
  }
}
const configData = JSON.parse(fs.readFileSync(path.join(dataDir, 'config.json'), 'utf-8'));
const transData = JSON.parse(fs.readFileSync(path.join(dataDir, 'trans.json'), 'utf-8'));
const masterData = JSON.parse(fs.readFileSync(path.join(dataDir, 'master_1.json'), 'utf-8'));

let tutsData = {
  bat: { simulation: { "1": { START_OVER: { grid: {}, OD: {}, BD: {} } } } },
  bowl: { simulation: { "1": { START_OVER: { grid: {}, OD: {}, BD: {} } } } }
};
const tutsPath = path.join(__dirname, 'extracted_tutorial_data.json');
if (fs.existsSync(tutsPath)) {
  try { tutsData = require(tutsPath); } catch (e) {}
}

// ---------------------------------------------------------------------------
// PERSISTENT DATABASE & COIN LEDGER (Survives Server Restarts)
// ---------------------------------------------------------------------------
const dbFile = path.join(dataDir, 'users_db.json');
let userProfiles = new Map();
let processedMatches = new Set();

function loadDatabase() {
  try {
    if (fs.existsSync(dbFile)) {
      const parsed = JSON.parse(fs.readFileSync(dbFile, 'utf-8'));
      if (parsed.users && Array.isArray(parsed.users)) {
        for (const u of parsed.users) {
          userProfiles.set(String(u.guid), u);
        }
      }
      if (parsed.processedMatches && Array.isArray(parsed.processedMatches)) {
        const arr = parsed.processedMatches.slice(-1000);
        processedMatches = new Set(arr);
      }
      console.log(`[Database] Loaded ${userProfiles.size} users, ${processedMatches.size} match records from disk.`);
    }
  } catch (e) {
    console.error("[Database] Error loading database:", e);
  }
}

let saveDbTimer = null;
function saveDatabase(immediate = false) {
  if (immediate) {
    if (saveDbTimer) {
      clearTimeout(saveDbTimer);
      saveDbTimer = null;
    }
    _doSaveDatabase();
    return;
  }
  if (saveDbTimer) return;
  saveDbTimer = setTimeout(() => {
    saveDbTimer = null;
    _doSaveDatabase();
  }, 1000);
}

function _doSaveDatabase() {
  try {
    const payload = {
      users: Array.from(userProfiles.values()),
      processedMatches: Array.from(processedMatches)
    };
    const tmpFile = `${dbFile}.tmp.${Date.now()}`;
    fs.writeFileSync(tmpFile, JSON.stringify(payload, null, 2), 'utf-8');
    fs.renameSync(tmpFile, dbFile);
  } catch (e) {
    console.error("[Database] Error writing to database:", e);
  }
}

loadDatabase();

function getOrCreateUser(guid, name) {
  const sGuid = String(guid);
  if (!userProfiles.has(sGuid)) {
    const defaultProfile = {
      guid: sGuid,
      userName: name || `Player_${sGuid.substring(0, 5)}`,
      totalCoins: 10000,
      totalGames: 0,
      totalWin: 0,
      totalLoss: 0,
      totalTie: 0,
      points: 100,
      rank: 1,
      favIplTeamId: 1105,
      favInternationalTeamId: 1
    };
    userProfiles.set(sGuid, defaultProfile);
    saveDatabase();
  }
  return userProfiles.get(sGuid);
}

// REST Endpoints
app.get('/services/feed/config', (req, res) => res.json({ Value: (configData.Value && configData.Value.Config) || configData.Config || configData }));
app.get('/services/feed/translation', (req, res) => res.json({ Value: (transData.Value && transData.Value.Translations) || transData.Translations || transData }));
app.get('/services/feeds/master_1.json', (req, res) => res.json({ Value: masterData }));
app.get('/services/feeds/squads/squad_1_:teamId.json', (req, res) => {
  const squadFile = path.join(dataDir, 'squads', `squad_1_${req.params.teamId}.json`);
  if (fs.existsSync(squadFile)) res.json({ Value: JSON.parse(fs.readFileSync(squadFile, 'utf-8')) });
  else res.status(404).json({ error: 'Squad not found' });
});

function extractBearerToken(req) {
  const authHeader = req.headers['authorization'] || req.headers['Authorization'];
  if (authHeader && typeof authHeader === 'string') {
    const parts = authHeader.split(' ');
    if (parts.length === 2 && /^bearer$/i.test(parts[0])) {
      return parts[1].trim();
    }
  }
  return null;
}

function requireAuth(req, res, next) {
  const token = extractBearerToken(req);
  if (!token) {
    return res.status(401).json({ meta: { retVal: 0 }, message: 'Unauthorized: Missing Bearer token' });
  }

  const parts = token.split('.');
  if (parts.length !== 3) {
    return res.status(401).json({ meta: { retVal: 0 }, message: 'Unauthorized: Malformed token' });
  }

  const tokenUid = parts[0];
  if (!verifySessionToken(tokenUid, token)) {
    return res.status(401).json({ meta: { retVal: 0 }, message: 'Unauthorized: Invalid or expired token' });
  }

  const callerUser = userProfiles.get(tokenUid);
  if (!callerUser) {
    return res.status(401).json({ meta: { retVal: 0 }, message: 'Unauthorized: Token owner not found' });
  }

  // IDOR Protection: /services/gameplay/resume/:guid strictly requires token owner match
  const isResumeRoute = req.originalUrl && req.originalUrl.includes('/services/gameplay/resume/');
  if (isResumeRoute && req.params.guid && String(req.params.guid) !== String(tokenUid)) {
    return res.status(403).json({ meta: { retVal: 0 }, message: 'Forbidden: Cannot access resume state of another user' });
  }

  const targetGuid = req.params.guid || tokenUid;
  const targetUser = userProfiles.get(String(targetGuid));
  if (!targetUser) {
    return res.status(404).json({ meta: { retVal: 0 }, message: 'User not found' });
  }

  req.caller = callerUser;
  req.user = targetUser;
  next();
}

app.get('/services/gameplay/resume/:guid', requireAuth, (req, res) => {
  const user = req.user;
  res.json({
    meta: { retVal: 1 },
    data: {
      totalCoins: user.totalCoins,
      minCoinsFriends: 200,
      minCoinsOnline: 200,
      minCoinsSolo: 200,
      minCoinsSuperFriends: 200,
      minCoinsSuperOnline: 200,
      minCoinsSuperSolo: 200,
      gameId: null,
      isdailybonus: 0,
      isbonus: 0
    }
  });
});
function sanitizeUserProfile(user) {
  if (!user) return null;
  const copy = { ...user };
  delete copy.sessionToken;
  delete copy.token;
  return copy;
}

app.get('/services/gameplay/profile/:guid', (req, res) => {
  const user = getOrCreateUser(req.params.guid || 'guest', 'Player');
  const clean = sanitizeUserProfile(user);
  res.json({
    meta: { retVal: 1 },
    data: {
      userInfo: {
        ...clean,
        favInternationalTeamId: clean.favInternationalTeamId || 1,
        favIplTeamId: clean.favIplTeamId || 1,
        totalTie: clean.totalTie || 0,
        totalSoloGames: clean.totalSoloGames || 0,
        totalSoloWin: clean.totalSoloWin || 0,
        totalSoloLoss: clean.totalSoloLoss || 0,
        totalSoloTie: clean.totalSoloTie || 0
      }
    }
  });
});

app.post(['/services/Session/login', '/login'], (req, res) => {
  const guid = `guest_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const user = getOrCreateUser(guid, 'CricketPro');
  const token = generateSessionToken(guid);
  user.sessionToken = token;
  saveDatabase();
  res.json({
    meta: { retVal: 1 },
    data: {
      GUID: guid,
      userName: user.userName,
      totalCoins: user.totalCoins,
      sessionToken: token,
      token: token,
      enCookie: token
    }
  });
});

app.post(['/services/Session/customlogin', '/customlogin'], (req, res) => {
  const email = (req.body && (req.body.emailId || req.body.email)) || '';
  let user = null;
  let guid = null;
  if (email) {
    for (const [uid, prof] of userProfiles.entries()) {
      if (prof.email === email || prof.userName === email) {
        user = prof;
        guid = uid;
        break;
      }
    }
  }
  if (!user) {
    guid = `user_${Date.now()}`;
    user = getOrCreateUser(guid, email ? email.split('@')[0] : 'CricketPlayer');
    if (email) user.email = email;
  }
  const token = generateSessionToken(guid);
  user.sessionToken = token;
  saveDatabase();
  const respData = {
    GUID: guid,
    userName: user.userName,
    totalCoins: user.totalCoins,
    sessionToken: token,
    token: token,
    enCookie: token,
    isRegistered: user.isRegistered || 1
  };
  res.json({
    meta: { retVal: 1 },
    Value: respData,
    data: respData
  });
});

app.post(['/services/Session/register', '/register'], (req, res) => {
  const email = (req.body && (req.body.emailId || req.body.email || req.body.userName)) || `user_${Date.now()}@lockdowncricket.com`;
  const userName = (req.body && req.body.userName) || email.split('@')[0];
  const guid = `user_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const user = getOrCreateUser(guid, userName);
  user.email = email;
  user.isRegistered = 1;
  const token = generateSessionToken(guid);
  user.sessionToken = token;
  saveDatabase();
  const regData = {
    GUID: guid,
    userName: user.userName,
    totalCoins: user.totalCoins,
    sessionToken: token,
    token: token,
    enCookie: token,
    isRegistered: 1
  };
  res.json({
    meta: { retVal: 1, message: 'Registered successfully' },
    Value: regData,
    data: regData
  });
});

// Conclude match API called on match abandonment or resume discard
app.post(['/socket/conclude-match', '/conclude-match', '/services/gameplay/conclude-match'], (req, res) => {
  const gameID = req.body && (req.body.gameID || req.body.roomId);
  const guid = req.body && (req.body.GUID || req.body.guid);
  if (gameID && activeRooms.has(gameID)) {
    const room = activeRooms.get(gameID);
    if (!guid || room.players.some(p => p.id === guid)) {
      room.clearAllTimers();
      activeRooms.delete(gameID);
      console.log(`[Conclude Match] Room ${gameID} concluded by ${guid || 'user'}`);
    }
  }
  return res.json({
    meta: { retVal: 1, message: 'Match concluded successfully' },
    Value: { gameID: gameID || null, status: 'concluded' },
    data: { gameID: gameID || null, status: 'concluded' }
  });
});

// Notification subscription state
const userNotificationSubs = new Map();

app.post(['/services/Notification/user/:guid/subscription', '/Notification/user/:guid/subscription'], (req, res) => {
  const guid = req.params.guid;
  const body = req.body || {};
  const deviceId = body.deviceIdentity || body.deviceId || 'device_default';
  const subData = {
    guid,
    deviceIdentity: deviceId,
    platformEndpoint: body.platformEndpoint || '',
    subscriptionArn: body.subscriptionArn || '',
    platform: body.platform || 2,
    isActive: body.isActive !== undefined ? Number(body.isActive) : 1,
    eventId: body.eventId || 0,
    updatedAt: new Date().toISOString()
  };
  userNotificationSubs.set(`${guid}_${deviceId}`, subData);
  res.json({
    meta: { retVal: 1, message: 'Subscription registered successfully' },
    Value: { success: true, ...subData },
    data: { success: true, ...subData }
  });
});

app.post(['/services/Notification/user/:guid/deviceupdate', '/Notification/user/:guid/deviceupdate'], (req, res) => {
  const guid = req.params.guid;
  const body = req.body || {};
  const deviceId = body.deviceIdentity || body.deviceId || 'device_default';
  const existing = userNotificationSubs.get(`${guid}_${deviceId}`) || {};
  const updated = {
    ...existing,
    guid,
    deviceIdentity: deviceId,
    platformEndpoint: body.platformEndpoint || existing.platformEndpoint || '',
    subscriptionArn: body.subscriptionArn || existing.subscriptionArn || '',
    platform: body.platform || existing.platform || 2,
    enableNotification: body.enableNotification !== undefined ? body.enableNotification : true,
    isActive: body.isActive !== undefined ? Number(body.isActive) : 1,
    eventId: body.eventId || 0,
    updatedAt: new Date().toISOString()
  };
  userNotificationSubs.set(`${guid}_${deviceId}`, updated);
  res.json({
    meta: { retVal: 1, message: 'Device updated successfully' },
    Value: { success: true, ...updated },
    data: { success: true, ...updated }
  });
});

app.get(['/services/Notification/user/:guid/subscription', '/Notification/user/:guid/subscription'], (req, res) => {
  const guid = req.params.guid;
  const deviceId = req.query.deviceId || 'device_default';
  const sub = userNotificationSubs.get(`${guid}_${deviceId}`) || {
    guid,
    deviceIdentity: deviceId,
    platformEndpoint: '',
    subscriptionArn: '',
    platform: 2,
    isActive: 1,
    eventId: 0
  };
  res.json({
    meta: { retVal: 1, message: 'Subscription retrieved successfully' },
    Value: [sub],
    data: [sub]
  });
});

app.get('/services/leaderboards/overall/:opttype', (req, res) => {
  const allUsers = Array.from(userProfiles.values())
    .sort((a, b) => (b.totalCoins || 0) - (a.totalCoins || 0))
    .slice(0, 20)
    .map((u, idx) => ({
      rank: idx + 1,
      curRno: idx + 1,
      userGuid: u.guid,
      profileUrl: u.profilePic || './images/avatar/0.png',
      userName: u.userName || 'Player',
      points: u.points || 0,
      totalGames: u.totalGames || 0,
      totalWin: u.totalWin || 0,
      totalLoss: u.totalLoss || 0,
      totalTie: u.totalTie || 0,
      coins: u.totalCoins || 10000
    }));

  res.json({ meta: { retVal: 1 }, data: { userInfo: allUsers } });
});

app.get(['/services/leaderboards/user/:guid/:opttype', '/services/leaderboards/user/:guid'], (req, res) => {
  const user = getOrCreateUser(req.params.guid || 'guest', 'Player');
  res.json({
    meta: { retVal: 1 },
    data: {
      userInfo: {
        rank: 1,
        curRno: 1,
        userGuid: user.guid,
        profileUrl: user.profilePic || './images/avatar/0.png',
        userName: user.userName || 'Player',
        totalGames: user.totalGames || 0,
        totalWin: user.totalWin || 0,
        totalLoss: user.totalLoss || 0,
        totalTie: user.totalTie || 0,
        coins: user.totalCoins || 10000
      }
    }
  });
});

// ---------------------------------------------------------------------------
// DYNAMIC SQUAD VALIDATION ENGINE (Zero Hardcoded IDs)
// ---------------------------------------------------------------------------
function getTeamPlaying11(teamId) {
  try {
    const squadFile = path.join(dataDir, 'squads', `squad_1_${teamId}.json`);
    if (fs.existsSync(squadFile)) {
      const data = JSON.parse(fs.readFileSync(squadFile, 'utf-8'));
      const players = data.players || data.Players || (data.Value && (data.Value.players || data.Value.Players)) || [];
      const ids = players.map(p => p.id || p.ID).filter(id => id !== undefined && id !== null);
      if (ids.length >= 11) return ids.slice(0, 11);
      if (ids.length > 0) return ids;
    }
  } catch (e) {
    console.error(`[Squad] Error loading squad for team ${teamId}:`, e);
  }

  // Fallback to real India squad (Team 1) if team file is unavailable
  try {
    const defaultSquadFile = path.join(dataDir, 'squads', 'squad_1_1.json');
    if (fs.existsSync(defaultSquadFile)) {
      const data = JSON.parse(fs.readFileSync(defaultSquadFile, 'utf-8'));
      const players = data.players || [];
      return players.map(p => p.id).slice(0, 11);
    }
  } catch (e) {}

  return [];
}

function normalisePlaying11(playerList, teamId = 1105) {
  const authenticSquad = getTeamPlaying11(teamId);
  if (Array.isArray(playerList) && playerList.length >= 2) {
    const filtered = playerList.map(Number).filter(id => Number.isFinite(id) && authenticSquad.includes(id));
    const unique = [...new Set(filtered)];
    if (unique.length >= 2) {
      // Complete XI with remaining authentic players if client sent fewer
      for (const authId of authenticSquad) {
        if (unique.length >= 11) break;
        if (!unique.includes(authId)) unique.push(authId);
      }
      return unique.slice(0, 11);
    }
  }
  return authenticSquad;
}

// ---------------------------------------------------------------------------
// SOCKET.IO HIGH-CONCURRENCY ARCHITECTURE (Path: /ldsocket, EIO3 Supported)
// ---------------------------------------------------------------------------
const server = http.createServer(app);
const io = socketIo(server, {
  path: '/ldsocket',
  allowEIO3: true,
  cors: {
    origin: function (origin, callback) {
      if (isOriginAllowed(origin)) {
        return callback(null, true);
      }
      return callback(new Error('CORS policy: Origin not allowed on WebSocket: ' + origin), false);
    },
    methods: ['GET', 'POST'],
    credentials: true
  },
  pingTimeout: 30000,
  pingInterval: 10000
});

// Active Rooms Map & Real Human Matchmaking Queue
const activeRooms = new Map();
const waitingMatchQueue = []; // [{ socket, userId, teamId, overs, playerList, timer }]
let globalEventCounter = 1;
function nextEventId() {
  return Date.now() * 1000 + (globalEventCounter++ % 1000);
}

class CricketRoom {
    constructor(roomId, overCount = 2) {
    this.roomId = roomId;
    this.overCount = overCount;
    this.maxBalls = overCount * 6;
    this.players = [];

    // Toss & Match Progression
    this.tossWinner = null;
    this.tossCompleted = false;
    this.tossCaller = null;
    this.tossPromptSent = false;
    this.battingUserId = null;
    this.bowlingUserId = null;
    this.battingTeamId = null;
    this.bowlingTeamId = null;

    this.currentInnings = 1;
    this.target = null;
    this.isMatchEnded = false;
    this.matchStarted = false; // Bug 1: Track if match/innings started

    // Dismissed players per innings (Set of String IDs)
    this.dismissedBatsmen = new Set();

    // Stats history
    this.inn1 = { runs: 0, wickets: 0, balls: 0, overs: "0.0", battingUserId: null, bowlingUserId: null };
    this.inn2 = { runs: 0, wickets: 0, balls: 0, overs: "0.0", battingUserId: null, bowlingUserId: null, target: null };

    // Active On-field State
    this.onStrikeBatsman = null;
    this.nonStriker = null;
    this.currentBowler = null;
    this.scorecard = null;
    this.currentCardIndex = 0;

    // Individual Bowler Tracking: bowlerId -> { balls: 0, runs: 0, wickets: 0, maidens: 0, curOverRuns: 0, curOverBalls: 0 }
    this.bowlerStats = new Map();

    // Anti-Cheat & Turn Guards
    this.ballPending = false;
    this.waitingForBatsman = false;

    // Timers
    this.disconnectTimer = null;
    this.disconnectTimers = new Map(); // Bug 7: Track disconnect per userId
    this.cleanupTimer = null; // Bug 6: Rematch cleanup timer
    this.batsmanSelectionTimer = null;
    this.turnTimer = null;
    this.timers = [];

    // Turn & Over Tracking (O9, O11)
    this.legalBallsInOver = 0;
    this.isFreeHit = false;
    this.matchId = roomId;
    this.rematchCount = 0;
  }

  registerTimer(fn, ms) {
    const t = setTimeout(() => {
      this.timers = this.timers.filter(id => id !== t);
      fn();
    }, ms);
    this.timers.push(t);
    return t;
  }

  clearAllTimers() {
    if (this.cleanupTimer) { clearTimeout(this.cleanupTimer); this.cleanupTimer = null; }
    if (this.disconnectTimer) { clearTimeout(this.disconnectTimer); this.disconnectTimer = null; }
    for (const [uid, timer] of this.disconnectTimers.entries()) {
      clearTimeout(timer);
    }
    this.disconnectTimers.clear();
    if (this.batsmanSelectionTimer) { clearTimeout(this.batsmanSelectionTimer); this.batsmanSelectionTimer = null; }
    if (this.turnTimer) { clearTimeout(this.turnTimer); this.turnTimer = null; }
    for (const t of this.timers) {
      clearTimeout(t);
    }
    this.timers = [];
  }

  getOpponent(userId) {
    // Bug 1: Return null when there is no real opponent (never return self)
    return this.players.find(p => p.id !== userId) || null;
  }

  cleanup() {
    this.clearAllTimers();
    activeRooms.delete(this.roomId);
    console.log(`[Room ${this.roomId}] Cleaned up.`);
  }
}

// Extract available batsmen strictly from the dynamic Playing XI
function getAvailableBatsmen(room, userId) {
  const player = room.players.find(p => p.id === userId);
  const xi = (player && player.playing11 && player.playing11.length)
    ? player.playing11
    : getTeamPlaying11(player ? player.teamId : 1105);

  const striker = room.scorecard && room.scorecard.onStrikeBatsman ? String(room.scorecard.onStrikeBatsman.player_id) : null;
  const nonStriker = room.scorecard && room.scorecard.nonStriker ? String(room.scorecard.nonStriker.player_id) : null;

  return xi.filter(id => {
    const sId = String(id);
    return !room.dismissedBatsmen.has(sId) && sId !== striker && sId !== nonStriker;
  });
}

// Extract available bowlers strictly from the dynamic Playing XI
function getAvailableBowlers(room, userId) {
  const player = room.players.find(p => p.id === userId);
  return (player && player.playing11 && player.playing11.length)
    ? player.playing11
    : getTeamPlaying11(player ? player.teamId : 1106);
}

function getBowlerStats(room, bowlerId) {
  const sId = String(bowlerId);
  if (!room.bowlerStats.has(sId)) {
    room.bowlerStats.set(sId, {
      balls: 0,
      runs: 0,
      wickets: 0,
      maidens: 0,
      curOverRuns: 0,
      curOverBalls: 0
    });
  }
  return room.bowlerStats.get(sId);
}

function createInitialScorecard(room, b1, b2, bowlerId) {
  const batPlayer = room.players.find(p => p.id === room.battingUserId);
  const bwlPlayer = room.players.find(p => p.id === room.bowlingUserId);

  const batXi = (batPlayer && batPlayer.playing11 && batPlayer.playing11.length)
    ? batPlayer.playing11
    : getTeamPlaying11(room.battingTeamId);
  const bwlXi = (bwlPlayer && bwlPlayer.playing11 && bwlPlayer.playing11.length)
    ? bwlPlayer.playing11
    : getTeamPlaying11(room.bowlingTeamId);

  const batscList = [];
  [b1, b2].forEach(pid => {
    if (pid && !batscList.some(b => String(b.id) === String(pid))) {
      batscList.push({ id: String(pid), R: 0, B: 0, '4': 0, '6': 0, SR: "0.0", Howout: "", Bowler: "", Fielder: "" });
    }
  });

  const bowlscList = bwlXi.map(pid => {
    const st = getBowlerStats(room, pid);
    const bOvers = `${Math.floor(st.balls / 6)}.${st.balls % 6}`;
    return {
      id: String(pid),
      O: bOvers,
      R: st.runs,
      W: st.wickets,
      B: st.balls,
      Maidens: st.maidens || 0,
      ER: st.balls > 0 ? ((st.runs / (st.balls / 6))).toFixed(1) : "0.0"
    };
  });
  if (bowlerId && !bowlscList.some(b => String(b.id) === String(bowlerId))) {
    const st = getBowlerStats(room, bowlerId);
    bowlscList.push({
      id: String(bowlerId),
      O: `${Math.floor(st.balls / 6)}.${st.balls % 6}`,
      R: st.runs,
      W: st.wickets,
      B: st.balls,
      Maidens: st.maidens || 0,
      ER: st.balls > 0 ? ((st.runs / (st.balls / 6))).toFixed(1) : "0.0"
    });
  }

  const bStats = getBowlerStats(room, bowlerId);
  const curBowlerOvers = `${Math.floor(bStats.balls / 6)}.${bStats.balls % 6}`;

  return {
    onStrikeBatsman: { player_id: String(b1), Runs: 0, Balls: 0, Fours: 0, Sixes: 0 },
    nonStriker: { player_id: String(b2), Runs: 0, Balls: 0, Fours: 0, Sixes: 0 },
    currentBowler: {
      player_id: String(bowlerId),
      Overs: curBowlerOvers,
      Runs: bStats.runs,
      Wickets: bStats.wickets,
      Maidens: bStats.maidens || 0
    },
    batsc: batscList,
    bowlsc: bowlscList,
    inningsInfo: {
      Total: 0,
      Wickets: 0,
      Balls: 0,
      Overs: "0.0",
      last6: [],
      maxOvers: room.overCount,
      target: room.target,
      currentInnings: room.currentInnings
    },
    isPP: true
  };
}

// ---------------------------------------------------------------------------
// SOCKET EVENT HANDLERS
// ---------------------------------------------------------------------------
io.on('connection', (socket) => {
  let currentUserId = null;

  console.log(`[Socket Connected] ID: ${socket.id}`);

  // 1. Authenticate (Session Verification & Zero-Trust Client Identity)
  function checkAuth(s) {
    if (!s.userId) {
      s.emit('AUTH_ERROR', { error: 'Unauthorized: Please authenticate first', code: 401 });
      return false;
    }
    return true;
  }

  // Session Revocation & Logout (Registered once per connection outside authenticate)
  socket.on('logout', safeHandler(socket, 'logout', (logoutData) => {
    const tokenToRevoke = (logoutData && (logoutData.token || logoutData.sessionToken)) || socket.sessionToken;
    if (tokenToRevoke) {
      revokeSessionToken(tokenToRevoke);
      console.log(`[Auth Revocation] Session token revoked: ${tokenToRevoke.substring(0, 15)}...`);
    }
    if (socket.userId && userProfiles.has(socket.userId)) {
      const u = userProfiles.get(socket.userId);
      if (u && u.sessionToken) {
        revokeSessionToken(u.sessionToken);
        u.sessionToken = null;
        saveDatabase();
      }
    }
    const prevUid = socket.userId;
    socket.userId = null;
    socket.authUserId = null;
    socket.sessionToken = null;
    socket.emit('LOGGED_OUT', { status: true, uid: prevUid });
  }));

  // 1. Authenticate (Session Verification & Zero-Trust Client Identity)
  socket.on('authenticate', safeHandler(socket, 'authenticate', (data) => {
    const rawUid = (data && data.user && (data.user.uid || data.user.id)) || (data && data.uid);
    let clientToken = (data && (data.sessionToken || data.token || data.authToken)) ||
                      (data && data.user && (data.user.sessionToken || data.user.token || data.user.enCookie));

    // Bug 4: Only accept string token
    if (typeof clientToken !== 'string') {
      clientToken = null;
    }

    // Bug 3: A claimed UID without a valid token must NEVER be accepted.
    if (rawUid) {
      if (!clientToken || !verifySessionToken(rawUid, clientToken)) {
        console.warn(`[Auth Blocked] Rejected claimed UID ${rawUid}: Missing, invalid, forged or expired session token`);
        return socket.emit('AUTH_ERROR', { error: 'Authentication failed: Invalid or expired session token', code: 401 });
      }
      currentUserId = String(rawUid);
    } else {
      // Only issue a fresh token for a brand-new guest id generated by the server when no UID was claimed.
      currentUserId = `guest_${crypto.randomBytes(4).toString('hex')}`;
    }

    socket.userId = currentUserId;
    socket.authUserId = currentUserId;

    const userProfile = getOrCreateUser(currentUserId, data && data.userName);
    const activeToken = clientToken || generateSessionToken(currentUserId);
    userProfile.sessionToken = activeToken;
    socket.sessionToken = activeToken;
    saveDatabase();

    socket.emit('AUTHORIZED', {
      status: true,
      uid: currentUserId,
      userName: userProfile.userName,
      totalCoins: userProfile.totalCoins,
      sessionToken: userProfile.sessionToken
    });
    console.log(`[Auth] User ${currentUserId} authenticated with verified session token.`);

    // Auto-reconnect to existing active match if present
    for (const [roomId, room] of activeRooms.entries()) {
      if (!room.isMatchEnded && room.players.some(p => p.id === currentUserId)) {
        console.log(`[Reconnection Detected] User ${currentUserId} reconnected to active match in room ${roomId}`);
        if (room.disconnectTimers && room.disconnectTimers.has(currentUserId)) {
          clearTimeout(room.disconnectTimers.get(currentUserId));
          room.disconnectTimers.delete(currentUserId);
        }
        if (room.disconnectTimer) {
          clearTimeout(room.disconnectTimer);
          room.disconnectTimer = null;
        }
        socket.join(roomId);
        socket.roomId = roomId;
        const player = room.players.find(p => p.id === currentUserId);
        if (player) player.socketId = socket.id;

        socket.to(roomId).emit('OPP_RECONNECTED', { gameID: roomId, roomId: roomId, userId: currentUserId });
        io.to(roomId).emit('RESUME_GAME', { gameID: roomId, roomId: roomId });

        socket.emit('RECONNECT_SUCCESS', {
          gameID: roomId,
          roomId: roomId,
          currentInnings: room.currentInnings,
          battingUserId: room.battingUserId,
          bowlingUserId: room.bowlingUserId,
          scorecard: room.scorecard,
          overs: room.overCount,
          target: room.target
        });
        break;
      }
    }
  }));

  // 2. Check Game
  socket.on('CHECK_GAME', () => {
    socket.emit('VALID_GAME', { isValid: true });
  });

  // 3. Online Matchmaking (REAL HUMAN QUEUE WITH TIMEOUT BOT FALLBACK)
  socket.on('JOIN_ANY_ROOM', safeHandler(socket, 'JOIN_ANY_ROOM', (data) => {
    if (!checkAuth(socket)) return;
    const userTeamId = (data && data.teamId) || 1105;
    const overs = (data && (data.overs || data.userSelectedOver)) || 2;
    const playerList = data && data.playerList;

    // De-duplicate: remove any previous queue entry for same user (O7)
    const existingQueueIdx = waitingMatchQueue.findIndex(item => item.userId === currentUserId);
    if (existingQueueIdx !== -1) {
      clearTimeout(waitingMatchQueue[existingQueueIdx].timer);
      waitingMatchQueue.splice(existingQueueIdx, 1);
    }

    // Check if another human player is waiting with MATCHING OVERS (O7)
    const waitingIndex = waitingMatchQueue.findIndex(item => item.userId !== currentUserId && item.socket.connected && item.overs === overs);

    if (waitingIndex !== -1) {
      // MATCH FOUND: Pair two real humans!
      const opponentEntry = waitingMatchQueue.splice(waitingIndex, 1)[0];
      clearTimeout(opponentEntry.timer);

      const roomId = `room_pvp_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
      const room = new CricketRoom(roomId, overs);

      const uProfile1 = getOrCreateUser(opponentEntry.userId);
      const uProfile2 = getOrCreateUser(currentUserId);

      room.players.push({
        id: opponentEntry.userId,
        socketId: opponentEntry.socket.id,
        name: uProfile1.userName,
        teamId: opponentEntry.teamId,
        playing11: normalisePlaying11(opponentEntry.playerList, opponentEntry.teamId),
        isBot: false
      });

      room.players.push({
        id: currentUserId,
        socketId: socket.id,
        name: uProfile2.userName,
        teamId: userTeamId,
        playing11: normalisePlaying11(playerList, userTeamId),
        isBot: false
      });

      activeRooms.set(roomId, room);
      opponentEntry.socket.join(roomId);
      opponentEntry.socket.roomId = roomId;
      socket.join(roomId);
      socket.roomId = roomId;

      console.log(`[Matchmaking PVP] Matched ${opponentEntry.userId} vs ${currentUserId} in room ${roomId}`);

      // Notify both players of match room
      io.to(roomId).emit('ANY_ROOM_SUCCESS', { gameID: roomId, roomId: roomId, status: 1 });

      io.to(roomId).emit('JOIN_SUCCESS', {
        gameID: roomId,
        roomId: roomId,
        overs: room.overCount,
        players: {
          player1Info: { id: room.players[0].id, userName: room.players[0].name, teamId: room.players[0].teamId, profilePic: './images/avatar/0.png' },
          player2Info: { id: room.players[1].id, userName: room.players[1].name, teamId: room.players[1].teamId, profilePic: './images/avatar/1.png' }
        }
      });

      room.tossCaller = opponentEntry.userId;
      room.tossPromptSent = true;
      room.registerTimer(() => {
        io.to(roomId).emit('CALL_FOR_TOSS', { caller: room.tossCaller, venueId: 48, gameID: roomId, roomId: roomId });
      }, 1500);

    } else {
      // Queue is empty: Put player in queue with 6s timeout before bot fallback
      console.log(`[Matchmaking] User ${currentUserId} queued for real opponent (${overs} overs)...`);
      socket.emit('WAITING_FOR_OPP', { status: "SEARCHING", message: "Searching for real opponent in queue...", timeoutSec: 6 });

      const queueEntry = {
        socket: socket,
        userId: currentUserId,
        teamId: userTeamId,
        overs: overs,
        playerList: playerList,
        timer: null
      };

      queueEntry.timer = setTimeout(() => {
        // Timeout expired: pair with Bot
        const qIdx = waitingMatchQueue.indexOf(queueEntry);
        if (qIdx !== -1) {
          waitingMatchQueue.splice(qIdx, 1);
          console.log(`[Matchmaking Timeout] No human found for ${currentUserId}. Spawning Virat Bot match.`);

          const roomId = `room_bot_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
          const room = new CricketRoom(roomId, overs);
          const uProfile = getOrCreateUser(currentUserId);
          const botTeamId = (userTeamId == 1105 ? 1106 : 1105);

          room.players.push({
            id: currentUserId,
            socketId: socket.id,
            name: uProfile.userName,
            teamId: userTeamId,
            playing11: normalisePlaying11(playerList, userTeamId),
            isBot: false
          });

          room.players.push({
            id: 'bot_virat_18',
            socketId: null,
            name: 'Virat Bot',
            teamId: botTeamId,
            playing11: getTeamPlaying11(botTeamId),
            isBot: true
          });

          activeRooms.set(roomId, room);
          socket.join(roomId);
          socket.roomId = roomId;

          socket.emit('ANY_ROOM_SUCCESS', { gameID: roomId, roomId: roomId, status: 1 });

          socket.emit('JOIN_SUCCESS', {
            gameID: roomId,
            roomId: roomId,
            overs: room.overCount,
            players: {
              player1Info: { id: room.players[0].id, userName: room.players[0].name, teamId: room.players[0].teamId, profilePic: './images/avatar/0.png' },
              player2Info: { id: room.players[1].id, userName: room.players[1].name, teamId: room.players[1].teamId, profilePic: './images/avatar/1.png' }
            }
          });

          room.tossCaller = currentUserId;
          room.registerTimer(() => {
            socket.emit('CALL_FOR_TOSS', { caller: currentUserId, venueId: 48, gameID: roomId, roomId: roomId });
          }, 1200);
        }
      }, 6000);

      waitingMatchQueue.push(queueEntry);
    }
  }));

  // 4. Solo Mode (Direct Bot Match)
  socket.on('PLAY_SOLO', safeHandler(socket, 'PLAY_SOLO', (data) => {
    if (!checkAuth(socket)) return;
    const userTeamId = (data && data.teamId) || 1105;
    const oppTeamId = (data && data.oppTeamId) || (userTeamId == 1105 ? 1106 : 1105);
    const overs = (data && (data.overs || data.userSelectedOver)) || 2;
    const playerList = data && data.playerList;

    const roomId = `room_solo_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const room = new CricketRoom(roomId, overs);
    const uProfile = getOrCreateUser(currentUserId);

    room.players.push({
      id: currentUserId,
      socketId: socket.id,
      name: uProfile.userName,
      teamId: userTeamId,
      playing11: normalisePlaying11(playerList, userTeamId),
      isBot: false
    });

    room.players.push({
      id: 'bot_virat_18',
      socketId: null,
      name: 'Virat Bot',
      teamId: oppTeamId,
      playing11: getTeamPlaying11(oppTeamId),
      isBot: true
    });

    activeRooms.set(roomId, room);
    socket.join(roomId);
    socket.roomId = roomId;

    socket.emit('JOIN_SUCCESS', {
      gameID: roomId,
      roomId: roomId,
      overs: room.overCount,
      players: {
        player1Info: { id: room.players[0].id, userName: room.players[0].name, teamId: room.players[0].teamId, profilePic: './images/avatar/0.png' },
        player2Info: { id: room.players[1].id, userName: room.players[1].name, teamId: room.players[1].teamId, profilePic: './images/avatar/1.png' }
      }
    });

    room.tossCaller = currentUserId;
    room.tossPromptSent = true;
    room.registerTimer(() => {
      io.to(roomId).emit('CALL_FOR_TOSS', { caller: currentUserId, venueId: (data && data.venueId) || 48, gameID: roomId, roomId: roomId });
    }, 1200);
  }));

  // 5. Create Friend Room
  socket.on('CREATE_ROOM', safeHandler(socket, 'CREATE_ROOM', (data) => {
    if (!checkAuth(socket)) return;
    const roomId = `room_${Math.floor(100000 + Math.random() * 900000)}`;
    const overs = (data && (data.overs || data.userSelectedOver)) || 2;
    const uTeam = (data && (data.teamId || data.userTeamId)) || 1105;
    const room = new CricketRoom(roomId, overs);
    const uProfile = getOrCreateUser(currentUserId);

    room.players.push({
      id: currentUserId,
      socketId: socket.id,
      name: uProfile.userName,
      teamId: uTeam,
      playing11: normalisePlaying11(data && data.playerList, uTeam),
      isBot: false
    });

    activeRooms.set(roomId, room);
    socket.join(roomId);
    socket.roomId = roomId;

    socket.emit('CREATE_SUCCESS', { gameID: roomId, roomId: roomId, gID: roomId });
  }));

  // 5b. Friend Join Code Lookup (emitted by JoinGame screen before team selection)
  socket.on('JOIN_FRIEND', safeHandler(socket, 'JOIN_FRIEND', (data) => {
    if (!checkAuth(socket)) return;
    const roomId = (data && (data.gameID || data.roomId || data.gID));
    const room = activeRooms.get(roomId);
    if (!room) {
      socket.emit('ERROR', { code: '101', message: "Room not found" });
      return;
    }
    if (room.players.length >= 2 && !room.players.some(p => p.id === currentUserId)) {
      socket.emit('ERROR', { code: '102', message: "Room is already full" });
      return;
    }
    const host = room.players[0] || {};
    socket.emit('SELECT_TEAM', {
      gameID: roomId,
      roomId: roomId,
      oppTeam: host.teamId,
      oppName: host.name || 'Friend',
      oppAvatar: './images/avatar/0.png',
      overs: room.overCount
    });
  }));

  // 6. Join Friend Room
  socket.on('JOIN_ROOM', safeHandler(socket, 'JOIN_ROOM', (data) => {
    if (!checkAuth(socket)) return;
    const roomId = (data && (data.gameID || data.roomId || data.gID));
    const room = activeRooms.get(roomId);
    if (!room) {
      socket.emit('ERROR', { code: '101', message: "Room not found" });
      return;
    }

    if (room.players.length >= 2 && !room.players.some(p => p.id === currentUserId)) {
      socket.emit('ERROR', { code: '102', message: "Room is already full" });
      return;
    }

    let p2 = room.players.find(p => p.id === currentUserId);
    if (!p2) {
      const oppTeam = (room.players[0].teamId == 1105 ? 1106 : 1105);
      const uProfile = getOrCreateUser(currentUserId);
      p2 = {
        id: currentUserId,
        socketId: socket.id,
        name: uProfile.userName,
        teamId: (data && data.teamId) || oppTeam,
        playing11: normalisePlaying11(data && data.playerList, (data && data.teamId) || oppTeam),
        isBot: false
      };
      room.players.push(p2);
    } else {
      p2.socketId = socket.id;
    }

    socket.join(roomId);
    socket.roomId = roomId;

    if (room.players.length === 2) {
      io.to(roomId).emit('JOIN_SUCCESS', {
        gameID: roomId,
        roomId: roomId,
        overs: room.overCount,
        players: {
          player1Info: { id: room.players[0].id, userName: room.players[0].name, teamId: room.players[0].teamId, profilePic: './images/avatar/0.png' },
          player2Info: { id: room.players[1].id, userName: room.players[1].name, teamId: room.players[1].teamId, profilePic: './images/avatar/1.png' }
        }
      });

      room.tossCaller = room.players[0].id;
      room.tossPromptSent = true;
      room.registerTimer(() => {
        io.to(roomId).emit('CALL_FOR_TOSS', { caller: room.tossCaller, venueId: 48, gameID: roomId, roomId: roomId });
      }, 1200);
    } else {
      // Bug 2: Re-send current state when user is already the sole player in room
      socket.emit('JOIN_SUCCESS', {
        gameID: roomId,
        roomId: roomId,
        overs: room.overCount,
        players: {
          player1Info: { id: room.players[0].id, userName: room.players[0].name, teamId: room.players[0].teamId, profilePic: './images/avatar/0.png' }
        }
      });
    }
  }));

  // 7. Confirm Team
  socket.on('CONFIRM_TEAM', safeHandler(socket, 'CONFIRM_TEAM', (data) => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room || room.players.length !== 2) return;

    const player = room.players.find(p => p.id === currentUserId);
    if (player) {
      if (data && data.teamId) player.teamId = data.teamId;
      if (data && data.playerList) player.playing11 = normalisePlaying11(data.playerList, player.teamId);
    }

    // R5: Set room.tossCaller if empty; never emit caller as currentUserId if another caller exists
    if (!room.tossCaller && room.players[0]) {
      room.tossCaller = room.players[0].id;
    }

    // R5: Emit CALL_FOR_TOSS only once per toss (ignore if room.tossCompleted or toss prompt was already sent)
    if (!room.tossCompleted && !room.tossPromptSent) {
      room.tossPromptSent = true;
      room.registerTimer(() => {
        io.to(room.roomId).emit('CALL_FOR_TOSS', { caller: room.tossCaller, venueId: 48, gameID: room.roomId, roomId: room.roomId });
      }, 1000);
    }
  }));

  socket.on('CALL_FOR_TOSS', safeHandler(socket, 'CALL_FOR_TOSS', (data) => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room || room.players.length !== 2) return;
    if (!room.tossCompleted && !room.tossPromptSent) {
      room.tossPromptSent = true;
      io.to(room.roomId).emit('CALL_FOR_TOSS', { caller: room.tossCaller || currentUserId, venueId: 48, gameID: room.roomId, roomId: room.roomId });
    }
  }));

  // 8. Authentic Coin Toss (Real 50/50 Server Probability)
  socket.on('COIN_SIDE_SELECTION', safeHandler(socket, 'COIN_SIDE_SELECTION', (data) => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room || room.players.length !== 2 || room.tossCompleted) return; // Bug 2: Incomplete room guard
    if (socket.userId !== room.tossCaller) { // Bug 8: Only accept from room.tossCaller
      console.warn(`[Toss Security] Non-caller ${socket.userId} attempted coin side selection. Blocked.`);
      return;
    }

    const chosenSide = (data && (data.selectedSide || data.side) || "HEADS").toUpperCase();
    const flippedSide = Math.random() < 0.5 ? "HEADS" : "TAILS";
    const userWonToss = (chosenSide === flippedSide);

    const opponent = room.getOpponent(currentUserId);
    room.tossWinner = userWonToss ? currentUserId : (opponent ? opponent.id : currentUserId);
    room.tossCompleted = true;

    console.log(`[Coin Toss] Room ${room.roomId}: Called ${chosenSide}, Landed ${flippedSide}. Winner: ${room.tossWinner}`);

    io.to(room.roomId).emit('CHOOSE_BAT_OR_BOWL', {
      gameID: room.roomId,
      roomId: room.roomId,
      tossWinner: room.tossWinner,
      tossWinnerId: room.tossWinner,
      winningSide: flippedSide,
      flippedSide: flippedSide,
      isUserWinner: (currentUserId === room.tossWinner)
    });

    const winningPlayer = room.players.find(p => p.id === room.tossWinner);
    if (winningPlayer && winningPlayer.isBot) {
      room.registerTimer(() => {
        const botDecision = Math.random() < 0.5 ? "bat" : "bowl";
        executeBatBowlSelection(room, room.tossWinner, botDecision);
      }, 1500);
    }
  }));

  // 9. Bat or Bowl Choice (Turn-Protected)
  socket.on('ON_CHOOSE_BAT_OR_BOWL', safeHandler(socket, 'ON_CHOOSE_BAT_OR_BOWL', (data) => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room || room.players.length !== 2) return; // Bug 2: Incomplete room guard
    if (room.battingUserId) return; // Bug 8: Ignore if room.battingUserId is already set

    if (socket.userId !== room.tossWinner) {
      console.warn(`[Toss Security] Non-winner ${socket.userId} attempted bat/bowl decision. Blocked.`);
      return;
    }

    const selection = (data && (data.selection || data.choice) || "bat").toLowerCase();
    executeBatBowlSelection(room, socket.userId, selection);
  }));

  // 10. Opening Batsmen Selection (Dynamic Squad Validated)
  socket.on('OPENING_BATSMAN_SELECTION', safeHandler(socket, 'OPENING_BATSMAN_SELECTION', (data) => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room) return;

    // Bug 8: Only accept if room.scorecard === null || room.scorecard.inningsInfo.Balls === 0
    if (room.scorecard && room.scorecard.inningsInfo && room.scorecard.inningsInfo.Balls > 0) {
      console.warn(`[Batsman Selection] Blocked: Innings already in progress.`);
      return;
    }

    if (socket.userId !== room.battingUserId) {
      console.warn(`[Batsman Selection] Non-batting player ${socket.userId} attempted batsman selection.`);
      return;
    }

    const availableBatsmen = getAvailableBatsmen(room, room.battingUserId);
    let b1 = null, b2 = null;

    if (data && data.selectedBatsman) {
      const requested = Array.isArray(data.selectedBatsman) ? data.selectedBatsman : [data.selectedBatsman];
      const valid = requested.filter(id => availableBatsmen.includes(Number(id)) || availableBatsmen.includes(String(id)));
      if (valid.length >= 2) { b1 = valid[0]; b2 = valid[1]; }
      else if (valid.length === 1) { b1 = valid[0]; b2 = availableBatsmen.find(id => String(id) !== String(b1)); }
    }
    if (!b1 || !b2) { b1 = availableBatsmen[0]; b2 = availableBatsmen[1] || availableBatsmen[0]; }

    // Bug 8: Reject duplicate batsman IDs (striker === nonStriker)
    if (String(b1) === String(b2)) {
      b2 = availableBatsmen.find(id => String(id) !== String(b1));
      if (!b2) {
        console.warn(`[Batsman Selection] Cannot select identical batsman for both striker and non-striker.`);
        return;
      }
    }

    const availableBowlers = getAvailableBowlers(room, room.bowlingUserId);
    const bowlerId = availableBowlers[availableBowlers.length - 1] || availableBowlers[0];

    room.onStrikeBatsman = b1;
    room.nonStriker = b2;
    room.currentBowler = bowlerId;

    room.scorecard = createInitialScorecard(room, b1, b2, bowlerId);
    room.openingOverScheduled = true;
    if (room.inn2FallbackTimer) {
      clearTimeout(room.inn2FallbackTimer);
      room.inn2FallbackTimer = null;
    }
    if (room.bowlerSelectionTimer) {
      clearTimeout(room.bowlerSelectionTimer);
      room.bowlerSelectionTimer = null;
    }
    if (!room.ballPending) {
      room.isOverDeliveryActive = false;
    }

    io.to(room.roomId).emit('BATSMAN_SELECTED', { gameID: room.roomId, roomId: room.roomId, scorecard: room.scorecard });
    io.to(room.roomId).emit('BOWLER_SELECTED', { gameID: room.roomId, roomId: room.roomId, scorecard: room.scorecard });

    room.registerTimer(() => startOverDelivery(room), 600);
  }));

  // 11. Bowler Selection (Dynamic Squad Validated)
  socket.on('BOWLER_SELECTION', safeHandler(socket, 'BOWLER_SELECTION', (data) => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room) return;

    if (socket.userId !== room.bowlingUserId) {
      console.warn(`[Bowler Selection] Non-bowling player ${socket.userId} attempted bowler selection.`);
      return;
    }

    const isAtInningsStart = !room.scorecard || !room.scorecard.inningsInfo || room.scorecard.inningsInfo.Balls === 0;
    const isBetweenOvers = room.legalBallsInOver === 0 && !room.ballPending;
    if (!isAtInningsStart && !isBetweenOvers) {
      console.warn(`[Bowler Selection] Blocked: Can only select bowler between overs or at innings start.`);
      return;
    }
    if (room.bowlerSelectionAt && (Date.now() - room.bowlerSelectionAt < 800)) {
      console.warn(`[Bowler Selection] Debounced rapid duplicate BOWLER_SELECTION.`);
      return;
    }
    room.bowlerSelectionAt = Date.now();
    if (room.inn2FallbackTimer) {
      clearTimeout(room.inn2FallbackTimer);
      room.inn2FallbackTimer = null;
    }

    const maxBowlerOvers = Math.max(1, Math.ceil(room.overCount / 5));
    const availableBowlers = getAvailableBowlers(room, room.bowlingUserId);

    let selectedBowler = null;
    if (data && data.selectedBowler) {
      const requested = Array.isArray(data.selectedBowler) ? data.selectedBowler[0] : data.selectedBowler;
      const sReq = String(requested);
      const isPrev = room.lastOverBowlerId && String(room.lastOverBowlerId) === sReq;
      const st = getBowlerStats(room, requested);
      const overLimitExceeded = Math.floor(st.balls / 6) >= maxBowlerOvers;

      if (!isPrev && !overLimitExceeded && (availableBowlers.includes(Number(requested)) || availableBowlers.includes(sReq))) {
        selectedBowler = requested;
      }
    }
    if (!selectedBowler) {
      selectedBowler = availableBowlers.find(b => {
        if (room.lastOverBowlerId && String(b) === String(room.lastOverBowlerId)) return false;
        const st = getBowlerStats(room, b);
        return Math.floor(st.balls / 6) < maxBowlerOvers;
      }) || availableBowlers[0];
    }
    room.currentBowler = selectedBowler;

    if (!room.onStrikeBatsman || !room.nonStriker) {
      const available = getAvailableBatsmen(room, room.battingUserId);
      room.onStrikeBatsman = available[0];
      room.nonStriker = available[1] || available[0];
    }

    if (!room.scorecard) {
      room.scorecard = createInitialScorecard(room, room.onStrikeBatsman, room.nonStriker, selectedBowler);
    } else {
      const bStats = getBowlerStats(room, selectedBowler);
      const bOvers = `${Math.floor(bStats.balls / 6)}.${bStats.balls % 6}`;
      room.scorecard.currentBowler = {
        player_id: String(selectedBowler),
        Overs: bOvers,
        Runs: bStats.runs,
        Wickets: bStats.wickets,
        Maidens: bStats.maidens || 0
      };
      if (room.scorecard.bowlsc) {
        let bEntry = room.scorecard.bowlsc.find(b => String(b.id) === String(selectedBowler));
        if (!bEntry) {
          room.scorecard.bowlsc.push({
            id: String(selectedBowler),
            O: bOvers,
            R: bStats.runs,
            W: bStats.wickets,
            B: bStats.balls,
            Maidens: bStats.maidens || 0,
            ER: bStats.balls > 0 ? ((bStats.runs / (bStats.balls / 6))).toFixed(1) : "0.0"
          });
        }
      }
    }

    if (isAtInningsStart && room.openingOverScheduled) {
      io.to(room.roomId).emit('BOWLER_SELECTED', { gameID: room.roomId, roomId: room.roomId, scorecard: room.scorecard });
      return;
    }
    if (isAtInningsStart) {
      room.openingOverScheduled = true;
      if (!room.ballPending) {
        room.isOverDeliveryActive = false;
      }
      io.to(room.roomId).emit('BATSMAN_SELECTED', { gameID: room.roomId, roomId: room.roomId, scorecard: room.scorecard });
    }
    io.to(room.roomId).emit('BOWLER_SELECTED', { gameID: room.roomId, roomId: room.roomId, scorecard: room.scorecard });
    if (room.bowlerSelectionTimer) {
      clearTimeout(room.bowlerSelectionTimer);
      room.bowlerSelectionTimer = null;
    }
    room.registerTimer(() => startOverDelivery(room), 600);
  }));

  // 12. New Batsman Selection after Wicket
  socket.on('SELECT_NEW_BATSMAN', safeHandler(socket, 'SELECT_NEW_BATSMAN', (data) => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room) return;

    if (socket.userId !== room.battingUserId) {
      console.warn(`[Batsman Selection] Non-batting player ${socket.userId} sent new batsman selection.`);
      return;
    }

    if (room.batsmanSelectionTimer) {
      clearTimeout(room.batsmanSelectionTimer);
      room.batsmanSelectionTimer = null;
    }

    const requestedId = data && (data.selectedBatsman || (Array.isArray(data.playerList) && data.playerList[0]));
    handleNewBatsmanSelection(room, requestedId);
  }));

  function triggerBowlDelivery(room, rawCardIndex) {
    if (!room || room.isMatchEnded || room.ballPending || room.waitingForBatsman) {
      console.warn(`[Delivery Guard] Cannot bowl while ball is pending or awaiting new batsman.`);
      return;
    }
    const cardIndex = (rawCardIndex !== undefined && rawCardIndex !== null)
      ? Number(rawCardIndex)
      : Math.floor(Math.random() * 6);
    room.currentCardIndex = cardIndex;
    room.ballPending = true;

    io.to(room.roomId).emit('ON_BOWL', {
      gameID: room.roomId,
      roomId: room.roomId,
      cardIndex: cardIndex,
      eventID: Date.now()
    });

    const battingPlayer = room.players.find(p => p.id === room.battingUserId);
    if (battingPlayer && battingPlayer.isBot) {
      room.registerTimer(() => {
        handleBallResolution(room, Math.random() < 0.7 ? 'attack' : 'defend');
      }, 1200);
    }
  }

  // 13. Turn-Enforced Bowling Delivery
  socket.on('ON_BOWL', safeHandler(socket, 'ON_BOWL', (data) => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room || room.isMatchEnded) return;

    if (socket.userId !== room.bowlingUserId) {
      console.warn(`[Turn Guard] User ${socket.userId} tried to bowl, expected ${room.bowlingUserId}`);
      return;
    }
    triggerBowlDelivery(room, data && data.cardIndex);
  }));

  // 14. Turn-Enforced Batting Shot (R1: safeHandler + checkAuth, single-cleared ballPending)
  socket.on('PLAY_SHOT', safeHandler(socket, 'PLAY_SHOT', (data) => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room || room.isMatchEnded) return;

    if (socket.userId !== room.battingUserId) {
      console.warn(`[Turn Guard] User ${socket.userId} tried to play shot, expected ${room.battingUserId}`);
      return;
    }

    if (!room.ballPending) {
      console.warn(`[Turn Guard] Duplicate shot or shot played before delivery.`);
      return;
    }
    // R1: Do NOT set room.ballPending = false here. handleBallResolution is the single place that clears it!

    const action = (data && (data.action || data.shotType)) || 'attack';
    handleBallResolution(room, action);
  }));

  // 15. Scorecard Inquiry
  socket.on('SCORE_CARD', safeHandler(socket, 'SCORE_CARD', () => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room) return;

    const teamsObj = {};
    for (const pl of room.players) {
      const xi = (pl.playing11 && pl.playing11.length) ? pl.playing11 : getTeamPlaying11(pl.teamId);
      teamsObj[pl.id] = { players: xi.map(id => Number(id)) };
    }

    const buildInningEntry = (sc, batUid, bowlUid, batTid, bowlTid) => {
      if (!sc) return null;
      const batsmen = (sc.batsc || []).map(b => ({
        player_id: Number(b.id),
        Runs: b.R || 0,
        Balls: b.B || 0,
        Fours: b['4'] || 0,
        Sixes: b['6'] || 0,
        SR: b.SR || "0.0",
        Howout: b.Howout || "",
        Bowler: b.Bowler || "",
        Fielder: b.Fielder || ""
      }));
      const rawBowlers = (sc.bowlsc || []).filter(bwl => (bwl.B && bwl.B > 0) || (bwl.O && bwl.O !== "0.0"));
      const usedBowlers = rawBowlers.length > 0 ? rawBowlers : (sc.bowlsc || []).slice(0, 1);
      const bowlers = usedBowlers.map(bwl => ({
        player_id: Number(bwl.id),
        Overs: bwl.O || "0.0",
        Maidens: bwl.Maidens || 0,
        Runs: bwl.R || 0,
        Wickets: bwl.W || 0,
        ER: bwl.ER || "0.0"
      }));
      return {
        BattingPlayerId: batUid,
        BowlingPlayerId: bowlUid,
        Battingteam: batTid,
        Bowlingteam: bowlTid,
        Total: sc.inningsInfo ? sc.inningsInfo.Total : 0,
        Wickets: sc.inningsInfo ? sc.inningsInfo.Wickets : 0,
        Balls: sc.inningsInfo ? sc.inningsInfo.Balls : 0,
        Byes: 0,
        Legbyes: 0,
        Noballs: 0,
        Wides: 0,
        Batsmen: batsmen,
        Bowlers: bowlers
      };
    };

    const inningsArr = [];
    if (room.currentInnings === 1) {
      const i1 = buildInningEntry(room.scorecard, room.battingUserId, room.bowlingUserId, room.battingTeamId, room.bowlingTeamId);
      if (i1) inningsArr.push(i1);
    } else {
      if (room.inn1Scorecard && room.inn1) {
        const i1 = buildInningEntry(room.inn1Scorecard, room.inn1.battingUserId, room.inn1.bowlingUserId, room.inn1.battingTeamId, room.inn1.bowlingTeamId);
        if (i1) inningsArr.push(i1);
      }
      if (room.scorecard && (room.openingOverScheduled || room.isMatchEnded || (room.scorecard.inningsInfo && room.scorecard.inningsInfo.Balls > 0))) {
        const i2 = buildInningEntry(room.scorecard, room.battingUserId, room.bowlingUserId, room.battingTeamId, room.bowlingTeamId);
        if (i2) inningsArr.push(i2);
      }
    }

    socket.emit('ON_SCORE_CARD', {
      gameID: room.roomId,
      roomId: room.roomId,
      Teams: teamsObj,
      Innings: inningsArr,
      Matchdetail: {
        overs: room.overCount || 1,
        target: room.target || null
      },
      scorecard: room.scorecard,
      inn1: room.inn1,
      inn2: room.inn2,
      currentInnings: room.currentInnings,
      target: room.target
    });
  }));

  // 16. Emojis
  socket.on('EMOJI', safeHandler(socket, 'EMOJI', (data) => {
    if (!checkAuth(socket)) return;
    if (socket.roomId) {
      socket.to(socket.roomId).emit('EMOJI', data);
    }
  }));

  // 17. Forfeit
  socket.on('FORFEIT', safeHandler(socket, 'FORFEIT', () => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (room && !room.isMatchEnded) {
      // Bug 1: If room has < 2 players, delete room and award nothing
      if (room.players.length < 2) {
        room.cleanup();
        return;
      }
      const opp = room.getOpponent(currentUserId);
      if (opp) {
        endMatch(room, opp.id, "Opponent forfeited the match.", { forfeited: true });
      } else {
        room.cleanup();
      }
    }
  }));

  // 18. Explicit Reconnect Request
  socket.on('RECONNECT_GAME', safeHandler(socket, 'RECONNECT_GAME', (data) => {
    if (!checkAuth(socket)) return;
    const rId = data && (data.roomId || data.gameID);
    const room = (rId && activeRooms.get(rId)) || Array.from(activeRooms.values()).find(r => !r.isMatchEnded && r.players.some(p => p.id === socket.userId));
    if (room && !room.isMatchEnded && room.players.some(p => p.id === socket.userId)) {
      if (room.disconnectTimers && room.disconnectTimers.has(socket.userId)) {
        clearTimeout(room.disconnectTimers.get(socket.userId));
        room.disconnectTimers.delete(socket.userId);
      }
      if (room.disconnectTimer) {
        clearTimeout(room.disconnectTimer);
        room.disconnectTimer = null;
      }
      socket.join(room.roomId);
      socket.roomId = room.roomId;
      const player = room.players.find(p => p.id === socket.userId);
      if (player) player.socketId = socket.id;

      socket.to(room.roomId).emit('OPP_RECONNECTED', { gameID: room.roomId, roomId: room.roomId, userId: socket.userId });
      io.to(room.roomId).emit('RESUME_GAME', { gameID: room.roomId, roomId: room.roomId });

      socket.emit('RECONNECT_SUCCESS', {
        gameID: room.roomId,
        roomId: room.roomId,
        currentInnings: room.currentInnings,
        battingUserId: room.battingUserId,
        bowlingUserId: room.bowlingUserId,
        scorecard: room.scorecard,
        overs: room.overCount,
        target: room.target,
        currentBowler: String(room.currentBowler),
        onStrikeBatsman: String(room.onStrikeBatsman),
        nonStriker: String(room.nonStriker),
        currentOver: Math.floor((room.scorecard && room.scorecard.inningsInfo && room.scorecard.inningsInfo.Balls || 0) / 6),
        pendingEvent: room.ballPending ? 'ON_BOWL' : (room.waitingForBatsman ? 'SELECT_NEW_BATSMAN' : 'START_BALL')
      });
      console.log(`[RECONNECT_GAME Success] User ${socket.userId} reconnected to ${room.roomId}`);
    }
  }));

  // 19. Rematch Handling
  socket.on('REMATCH', safeHandler(socket, 'REMATCH', () => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room) return;

    if (!room.rematchRequests) room.rematchRequests = new Set();
    room.rematchRequests.add(socket.userId);

    const opponent = room.getOpponent(socket.userId);
    if (opponent && opponent.isBot) {
      executeRematch(room);
    } else if (opponent) {
      const oppPlayer = room.players.find(p => p.id === opponent.id);
      if (room.rematchRequests.has(opponent.id)) {
        executeRematch(room);
      } else {
        if (oppPlayer && oppPlayer.socketId) {
          io.to(oppPlayer.socketId).emit('ON_REMATCH', {
            gameID: room.roomId,
            roomId: room.roomId,
            challengerId: socket.userId
          });
        }
      }
    }
  }));

  socket.on('NO_REMATCH', safeHandler(socket, 'NO_REMATCH', () => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room) return;
    const opp = room.getOpponent(socket.userId);
    if (opp && opp.socketId) {
      io.to(opp.socketId).emit('NO_REMATCH', {
        code: "OPP_REJECTED",
        gameID: room.roomId,
        roomId: room.roomId
      });
    }
  }));

  // 20. Disconnect Handling

  // =========================================================================
  // CLIENT EVENT CONTRACT ADAPTATIONS (O3)
  // =========================================================================
  socket.on('BOWL', safeHandler(socket, 'BOWL', (data) => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (!room || room.isMatchEnded) return;
    if (socket.userId && socket.userId !== room.bowlingUserId) return;
    triggerBowlDelivery(room, data && data.cardIndex);
  }));

  function handleAutoplayOrTimeUp(room, userId) {
    if (!room || room.isMatchEnded) return;
    if (userId === room.battingUserId && room.ballPending) {
      handleBallResolution(room, 'defend');
    } else if (userId === room.bowlingUserId && !room.ballPending && !room.waitingForBatsman) {
      triggerBowlDelivery(room, Math.floor(Math.random() * 6));
    }
  }

  socket.on('AUTOPLAY', safeHandler(socket, 'AUTOPLAY', () => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    handleAutoplayOrTimeUp(room, socket.userId);
  }));

  socket.on('TIME_UP', safeHandler(socket, 'TIME_UP', () => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    handleAutoplayOrTimeUp(room, socket.userId);
  }));

  socket.on('SIMULATE', safeHandler(socket, 'SIMULATE', () => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (room && !room.isMatchEnded) {
      io.to(room.roomId).emit('ON_SIMULATE', { roomId: room.roomId, status: true });
    }
  }));

  socket.on('CONFIRM_NEW_TEAM', safeHandler(socket, 'CONFIRM_NEW_TEAM', (data) => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (room && data && data.teamId) {
      const p = room.players.find(pl => pl.id === socket.userId);
      if (p) {
        p.teamId = data.teamId;
        if (data.playerList) p.playing11 = normalisePlaying11(data.playerList, p.teamId);
      }
    }
  }));

  socket.on('LEAVE_ROOM', safeHandler(socket, 'LEAVE_ROOM', () => {
    if (!checkAuth(socket)) return;
    const room = activeRooms.get(socket.roomId);
    if (room && !room.isMatchEnded) {
      // Bug 1: If there is no opponent (room.players.length < 2), just delete room and award nothing
      if (room.players.length < 2) {
        room.cleanup();
        return;
      }
      const winner = room.getOpponent(socket.userId);
      if (!winner) {
        room.cleanup();
        return;
      }
      endMatch(room, winner.id, "FORFEIT");
      io.to(room.roomId).emit('MATCH_AWARDED', { winnerId: winner.id, reason: "FORFEIT", coinsWon: 180 });
    }
  }));

  socket.on('REJOIN_ROOM', safeHandler(socket, 'REJOIN_ROOM', (data) => {
    if (!checkAuth(socket)) return;
    const targetRoomId = (data && (data.gameID || data.roomId)) || socket.roomId;
    const room = activeRooms.get(targetRoomId);
    if (room && !room.isMatchEnded && room.players.some(p => p.id === socket.userId)) {
      if (room.disconnectTimers && room.disconnectTimers.has(socket.userId)) {
        clearTimeout(room.disconnectTimers.get(socket.userId));
        room.disconnectTimers.delete(socket.userId);
      }
      if (room.disconnectTimer) {
        clearTimeout(room.disconnectTimer);
        room.disconnectTimer = null;
      }
      socket.join(targetRoomId);
      socket.roomId = targetRoomId;
      const player = room.players.find(p => p.id === socket.userId);
      if (player) player.socketId = socket.id;
      socket.to(targetRoomId).emit('OPP_RECONNECTED', { gameID: targetRoomId, roomId: targetRoomId, userId: socket.userId });
      io.to(targetRoomId).emit('RESUME_GAME', { gameID: targetRoomId, roomId: targetRoomId });

      const reconnectPayload = {
        gameID: room.roomId,
        roomId: room.roomId,
        currentInnings: room.currentInnings,
        battingUserId: room.battingUserId,
        bowlingUserId: room.bowlingUserId,
        scorecard: room.scorecard,
        overs: room.overCount,
        target: room.target,
        currentBowler: String(room.currentBowler),
        onStrikeBatsman: String(room.onStrikeBatsman),
        nonStriker: String(room.nonStriker),
        currentOver: Math.floor((room.scorecard && room.scorecard.inningsInfo && room.scorecard.inningsInfo.Balls || 0) / 6),
        pendingEvent: room.ballPending ? 'ON_BOWL' : (room.waitingForBatsman ? 'SELECT_NEW_BATSMAN' : 'START_BALL')
      };

      socket.emit('REJOIN_SUCCESS', reconnectPayload);
      socket.emit('RECONNECT_SUCCESS', reconnectPayload);
    }
  }));

  socket.on('disconnect', () => {
    const uid = socket.userId || currentUserId;
    console.log(`[Socket Disconnected] ${socket.id} (${uid})`);

    const qIdx = waitingMatchQueue.findIndex(item => item.socket.id === socket.id);
    if (qIdx !== -1) {
      clearTimeout(waitingMatchQueue[qIdx].timer);
      waitingMatchQueue.splice(qIdx, 1);
    }

    if (socket.roomId) {
      const room = activeRooms.get(socket.roomId);
      if (room && !room.isMatchEnded) {
        const player = room.players.find(p => p.id === uid);
        // Bug 7: Ignore disconnect events from sockets that have already been replaced!
        if (player && player.socketId !== socket.id) {
          console.log(`[Disconnect Ignored] Socket ${socket.id} has already been replaced by ${player.socketId}`);
          return;
        }

        io.to(room.roomId).emit('OPP_DISCONNECTED', { countdown: 60 });
        io.to(room.roomId).emit('PAUSE_GAME');

        // Bug 7: Track disconnect timer per userId
        if (room.disconnectTimers && room.disconnectTimers.has(uid)) {
          clearTimeout(room.disconnectTimers.get(uid));
          room.disconnectTimers.delete(uid);
        }

        const timer = setTimeout(() => {
          if (room.disconnectTimers) room.disconnectTimers.delete(uid);
          if (!room.isMatchEnded) {
            const curP = room.players.find(p => p.id === uid);
            const activeSock = curP ? io.sockets.sockets.get(curP.socketId) : null;
            if (activeSock && activeSock.connected && curP.socketId !== socket.id) {
              console.log(`[Disconnect Timeout Aborted] User ${uid} reconnected on ${curP.socketId}`);
              return;
            }

            if (room.players.length < 2) {
              room.cleanup();
              return;
            }

            const opp = room.getOpponent(uid);
            if (opp) {
              endMatch(room, opp.id, "Opponent timed out.", { timeout: true });
              io.to(room.roomId).emit("MATCH_AWARDED", { winnerId: opp.id, reason: "TIMEOUT", coinsWon: 180 });
            } else {
              room.cleanup();
            }
          }
        }, Number(process.env.DISCONNECT_TIMEOUT_MS) || 60000);

        if (room.disconnectTimers) room.disconnectTimers.set(uid, timer);
      }
    }
  });
});

// ---------------------------------------------------------------------------
// CORE MATCH ENGINE & STATE MACHINE (Cricket Rules, 2-Innings, Chasing)
// ---------------------------------------------------------------------------
function executeBatBowlSelection(room, decisionMakerId, selection) {
  if (!room || room.players.length !== 2) return; // Bug 2: Block unless 2 players
  const userWantsBat = (selection === "bat");
  const p1 = room.players[0];
  const p2 = room.players[1];

  if (decisionMakerId === p1.id) {
    room.battingUserId = userWantsBat ? p1.id : p2.id;
    room.bowlingUserId = userWantsBat ? p2.id : p1.id;
    room.battingTeamId = userWantsBat ? p1.teamId : p2.teamId;
    room.bowlingTeamId = userWantsBat ? p2.teamId : p1.teamId;
  } else {
    room.battingUserId = userWantsBat ? p2.id : p1.id;
    room.bowlingUserId = userWantsBat ? p1.id : p2.id;
    room.battingTeamId = userWantsBat ? p2.teamId : p1.teamId;
    room.bowlingTeamId = userWantsBat ? p1.teamId : p2.teamId;
  }

  // NOTE (Bug 8): Do NOT modify room.matchId or rematchCount here!
  room.legalBallsInOver = 0;
  room.isFreeHit = false;
  room.currentInnings = 1;
  room.matchStarted = true;
  room.legalBallsInOver = 0;
  room.isFreeHit = false;
  room.currentInnings = 1;
  room.dismissedBatsmen = new Set();
  room.bowlerStats.clear();

  console.log(`[Innings 1 Started] Room ${room.roomId}: Batting ${room.battingUserId} (Team ${room.battingTeamId}), Bowling ${room.bowlingUserId} (Team ${room.bowlingTeamId})`);

  io.to(room.roomId).emit('START_INNINGS', {
    gameID: room.roomId,
    roomId: room.roomId,
    innings: 1,
    currentInnings: 1,
    BattingPlayerId: room.battingUserId,
    battingUserId: room.battingUserId,
    BowlingPlayerId: room.bowlingUserId,
    bowlingUserId: room.bowlingUserId,
    Battingteam: room.battingTeamId,
    battingTeamId: room.battingTeamId,
    Bowlingteam: room.bowlingTeamId,
    bowlingTeamId: room.bowlingTeamId,
    tossWinner: room.tossWinner,
    soundId: "toss_won",
    overCount: room.overCount,
    target: null
  });

  // If batting player is Bot, bot selects opening batsmen; wait for human bowler if human is bowling!
  room.openingOverScheduled = false;
  const battingPlayer = room.players.find(p => p.id === room.battingUserId);
  const bowlingPlayer = room.players.find(p => p.id === room.bowlingUserId);
  if (battingPlayer && battingPlayer.isBot) {
    room.registerTimer(() => {
      if (room.openingOverScheduled || room.isMatchEnded) return;
      const availableBatsmen = getAvailableBatsmen(room, room.battingUserId);
      const b1 = availableBatsmen[0];
      const b2 = availableBatsmen[1] || availableBatsmen[0];
      const availableBowlers = getAvailableBowlers(room, room.bowlingUserId);
      const bowlerId = availableBowlers[availableBowlers.length - 1] || availableBowlers[0];

      room.onStrikeBatsman = b1;
      room.nonStriker = b2;
      if (!room.currentBowler) room.currentBowler = bowlerId;

      room.scorecard = createInitialScorecard(room, b1, b2, room.currentBowler);
      io.to(room.roomId).emit('BATSMAN_SELECTED', { gameID: room.roomId, roomId: room.roomId, scorecard: room.scorecard });

      if (bowlingPlayer && bowlingPlayer.isBot) {
        room.openingOverScheduled = true;
        io.to(room.roomId).emit('BOWLER_SELECTED', { gameID: room.roomId, roomId: room.roomId, scorecard: room.scorecard });
        room.registerTimer(() => startOverDelivery(room), 800);
      } else {
        if (room.bowlerSelectionTimer) clearTimeout(room.bowlerSelectionTimer);
        room.bowlerSelectionTimer = room.registerTimer(() => {
          if (!room.openingOverScheduled && !room.isMatchEnded && room.currentInnings === 1) {
            room.openingOverScheduled = true;
            io.to(room.roomId).emit('BOWLER_SELECTED', { gameID: room.roomId, roomId: room.roomId, scorecard: room.scorecard });
            startOverDelivery(room);
          }
        }, 30000);
      }
    }, 800);
  }
}

function startOverDelivery(room) {
  if (!room || !room.scorecard || room.isMatchEnded || room.isOverDeliveryActive) return;
  room.isOverDeliveryActive = true;
  if (room.bowlerSelectionTimer) {
    clearTimeout(room.bowlerSelectionTimer);
    room.bowlerSelectionTimer = null;
  }

  const simGroup = tutsData.bat.simulation["1"].START_OVER;
  io.to(room.roomId).emit('START_OVER', {
    gameID: room.roomId,
    roomId: room.roomId,
    grid: simGroup.grid,
    OD: simGroup.OD,
    BD: simGroup.BD,
    newBowlerId: String(room.currentBowler),
    scorecard: room.scorecard,
    eventID: Date.now()
  });

  room.registerTimer(() => {
    room.isOverDeliveryActive = false;
    if (!room || !room.scorecard || room.isMatchEnded) return;
    io.to(room.roomId).emit('START_BALL', {
      gameID: room.roomId,
      roomId: room.roomId,
      bowlerId: String(room.currentBowler),
      strikeBatsman: room.scorecard.onStrikeBatsman ? String(room.scorecard.onStrikeBatsman.player_id) : String(room.onStrikeBatsman),
      nonStrikeBatsman: room.scorecard.nonStriker ? String(room.scorecard.nonStriker.player_id) : String(room.nonStriker),
      target: room.target || null,
      scorecard: room.scorecard,
      eventID: Date.now()
    });
  }, 400);

  // If bowler is Bot, auto-deliver ball after 1.8s
  const bowlerPlayer = room.players.find(p => p.id === room.bowlingUserId);
  if (bowlerPlayer && bowlerPlayer.isBot) {
    room.registerTimer(() => {
      const cardIndex = Math.floor(Math.random() * 6);
      room.currentCardIndex = cardIndex;
      room.ballPending = true;
      io.to(room.roomId).emit('ON_BOWL', {
        gameID: room.roomId,
        roomId: room.roomId,
        cardIndex: cardIndex,
        eventID: Date.now()
      });

      // If batting player is ALSO bot, bot plays shot
      const battingPlayer = room.players.find(p => p.id === room.battingUserId);
      if (battingPlayer && battingPlayer.isBot) {
        room.registerTimer(() => handleBallResolution(room, 'attack'), 1200);
      }
    }, 1800);
  }
}


function handleNewBatsmanSelection(room, requestedId) {
  if (!room || !room.waitingForBatsman || room.isMatchEnded) return;

  const available = getAvailableBatsmen(room, room.battingUserId);
  if (!available || available.length === 0) {
    console.log("[ALL OUT] No batsmen left!");
    room.waitingForBatsman = false;
    room.registerTimer(() => handleInningsEnd(room), 1200);
    return;
  }

  let chosenId = null;
  if (requestedId) {
    const sReq = String(requestedId);
    chosenId = available.find(id => String(id) === sReq);
  }
  if (!chosenId) {
    chosenId = available[0];
  }

  room.onStrikeBatsman = chosenId;
  room.waitingForBatsman = false;

  const sc = room.scorecard;
  if (sc) {
    sc.onStrikeBatsman = { player_id: String(chosenId), Runs: 0, Balls: 0, Fours: 0, Sixes: 0 };
    if (!sc.batsc) sc.batsc = [];
    if (!sc.batsc.some(b => String(b.id) === String(chosenId))) {
      sc.batsc.push({ id: String(chosenId), R: 0, B: 0, 4: 0, 6: 0, SR: "0.0", Howout: "", Bowler: "", Fielder: "" });
    }
  }

  console.log(`[New Batsman In] Striker is now player ${chosenId}`);
  io.to(room.roomId).emit("BATSMAN_SELECTED", {
    gameID: room.roomId,
    roomId: room.roomId,
    scorecard: room.scorecard
  });

  room.registerTimer(() => scheduleNextBall(room), 1500);
}

function scheduleNextBall(room) {
  if (!room || !room.scorecard || room.isMatchEnded) return;

  // Strict cricket over check: an over ends ONLY when 6 legal balls have been bowled (O9)
  if (room.legalBallsInOver >= 6) {
    room.legalBallsInOver = 0;
    room.isFreeHit = false;

    // Bug 9: Maiden over tracking
    const prevBowlerStats = getBowlerStats(room, room.currentBowler);
    if (prevBowlerStats.curOverBalls === 6 && prevBowlerStats.curOverRuns === 0) {
      prevBowlerStats.maidens = (prevBowlerStats.maidens || 0) + 1;
      console.log(`[Maiden Over] Bowler ${room.currentBowler} bowled a maiden! Total maidens: ${prevBowlerStats.maidens}`);
    }
    prevBowlerStats.curOverRuns = 0;
    prevBowlerStats.curOverBalls = 0;
    if (room.scorecard && room.scorecard.currentBowler) {
      room.scorecard.currentBowler.Maidens = prevBowlerStats.maidens;
    }

    const completedOvers = Math.floor(room.scorecard.inningsInfo.Balls / 6);
    console.log(`[Over Completed] Over ${completedOvers} finished. Emitting END_OVER.`);

    io.to(room.roomId).emit('END_OVER', {
      gameID: room.roomId,
      roomId: room.roomId,
      overNumber: completedOvers,
      scorecard: room.scorecard,
      eventID: nextEventId()
    });

    if (completedOvers >= room.overCount) {
      console.log(`[Over Limit] Reached max overs ${room.overCount}. Innings ending.`);
      handleInningsEnd(room);
      return;
    }

    // Over completed: rotate strike for the new over
    const temp = room.scorecard.onStrikeBatsman;
    room.scorecard.onStrikeBatsman = room.scorecard.nonStriker;
    room.scorecard.nonStriker = temp;
    room.onStrikeBatsman = room.scorecard.onStrikeBatsman.player_id;
    room.nonStriker = room.scorecard.nonStriker.player_id;

    // Bug 9: Bowler over limit: bowler cannot bowl more than Math.max(1, Math.ceil(room.overCount / 5)) overs.
    const maxBowlerOvers = Math.max(1, Math.ceil(room.overCount / 5));
    const bowlers = getAvailableBowlers(room, room.bowlingUserId);
    let nextBowler = bowlers.find(b => {
      if (String(b) === String(room.currentBowler)) return false;
      const st = getBowlerStats(room, b);
      return Math.floor(st.balls / 6) < maxBowlerOvers;
    });
    if (!nextBowler) {
      nextBowler = bowlers.find(b => String(b) !== String(room.currentBowler)) || bowlers[0];
    }
    room.lastOverBowlerId = room.currentBowler;
    room.currentBowler = nextBowler;

    const bStats = getBowlerStats(room, nextBowler);
    const bOvers = `${Math.floor(bStats.balls / 6)}.${bStats.balls % 6}`;
    room.scorecard.currentBowler = {
      player_id: String(nextBowler),
      Overs: bOvers,
      Runs: bStats.runs,
      Wickets: bStats.wickets,
      Maidens: bStats.maidens
    };

    const bowlingPlayer = room.players.find(p => p.id === room.bowlingUserId);
    if (bowlingPlayer && bowlingPlayer.isBot) {
      startOverDelivery(room);
    } else {
      io.to(room.roomId).emit('SELECT_BOWLER', {
        gameID: room.roomId,
        roomId: room.roomId,
        availableBowlers: getAvailableBowlers(room, room.bowlingUserId),
        scorecard: room.scorecard
      });
      io.to(room.roomId).emit('BAT_BOWL_SELECTION', {
        gameID: room.roomId,
        roomId: room.roomId,
        bowlerSelected: false,
        batsmanSelected: true,
        isOverEnded: true,
        availableBowlers: getAvailableBowlers(room, room.bowlingUserId),
        scorecard: room.scorecard,
        eventID: nextEventId()
      });
      room.bowlerSelectionTimer = room.registerTimer(() => {
        if (!room.isOverDeliveryActive && room.legalBallsInOver === 0) {
          startOverDelivery(room);
        }
      }, 15000);
    }
  } else {
    // Next delivery in current over
    io.to(room.roomId).emit('START_BALL', {
      gameID: room.roomId,
      roomId: room.roomId,
      eventID: Date.now()
    });

    const bowlerPlayer = room.players.find(p => p.id === room.bowlingUserId);
    if (bowlerPlayer && bowlerPlayer.isBot) {
      room.registerTimer(() => {
        const cardIndex = Math.floor(Math.random() * 6);
        room.currentCardIndex = cardIndex;
        room.ballPending = true;
        io.to(room.roomId).emit('ON_BOWL', {
          gameID: room.roomId,
          roomId: room.roomId,
          cardIndex: cardIndex,
          eventID: Date.now()
        });

        // If batting player is ALSO bot
        const battingPlayer = room.players.find(p => p.id === room.battingUserId);
        if (battingPlayer && battingPlayer.isBot) {
          room.registerTimer(() => handleBallResolution(room, 'attack'), 1200);
        }
      }, 1500);
    }
  }
}

function handleBallResolution(room, shotType) {
  // Bug 8: return early if !room.ballPending
  if (!room || !room.scorecard || room.isMatchEnded || !room.ballPending) return;
  room.ballPending = false;

  const simGroup = (tutsData && tutsData.bat && tutsData.bat.simulation && tutsData.bat.simulation["1"] && tutsData.bat.simulation["1"].START_OVER)
    ? tutsData.bat.simulation["1"].START_OVER
    : { grid: STANDARD_FIELD_GRID };

  const dice1 = Math.floor(Math.random() * 6) + 1;
  const dice2 = Math.floor(Math.random() * 6) + 1;

  // Resolve ball strictly from grid cell (O8 / F8)
  const outcome = resolveBallFromGrid(
    simGroup.grid,
    room.currentCardIndex,
    dice1,
    dice2,
    room.isFreeHit,
    room.scorecard.inningsInfo.Wickets
  );

  room.isFreeHit = outcome.nextFreeHit;
  const sc = room.scorecard;
  const bStats = getBowlerStats(room, room.currentBowler);
  const curBatsman = (sc.batsc || []).find(b => String(b.id) === String(room.onStrikeBatsman));

  // Apply runs
  sc.inningsInfo.Total += outcome.runs;
  // Bug 9: Leg-bye runs do not credit to bowler runs conceded
  const isLegBye = outcome.extraType === 'legbye' || outcome.extraType === 'leg_bye';
  if (!isLegBye) {
    bStats.runs += outcome.runs;
    bStats.curOverRuns += outcome.runs;
  }

  if (outcome.isLegalBall) {
    room.legalBallsInOver++;
    sc.inningsInfo.Balls++;
    bStats.balls++;
    bStats.curOverBalls++;
    if (curBatsman) {
      curBatsman.B++;
      if (!outcome.isExtra) {
        curBatsman.R += outcome.runs;
        if (outcome.runs === 4) curBatsman['4']++;
        if (outcome.runs === 6) curBatsman['6']++;
      }
      curBatsman.SR = ((curBatsman.R / Math.max(1, curBatsman.B)) * 100).toFixed(1);
    }
    // Update active striker object in scorecard
    if (sc.onStrikeBatsman) {
      sc.onStrikeBatsman.Runs = curBatsman ? curBatsman.R : 0;
      sc.onStrikeBatsman.Balls = curBatsman ? curBatsman.B : 0;
    }
  } else {
    console.log(`[Extra Ball] ${outcome.extraType.toUpperCase()} - does not increment legal balls. Over legal count: ${room.legalBallsInOver}`);
  }

  // Handle Wicket (F1: 10 wickets = all out)
  if (outcome.isWicket) {
    sc.inningsInfo.Wickets++;
    bStats.wickets++;
    if (curBatsman) {
      const bowlingSquad = getTeamPlaying11(room.bowlingTeamId);
      const fielderId = bowlingSquad.find(id => String(id) !== String(room.currentBowler)) || room.currentBowler;
      curBatsman.Howout = outcome.soundId === "bowled" ? "b" : "c";
      curBatsman.Fielder = String(fielderId);
      curBatsman.Bowler = String(room.currentBowler);
    }
    room.dismissedBatsmen.add(String(room.onStrikeBatsman));
    console.log(`[WICKET FALLEN] Total Wickets: ${sc.inningsInfo.Wickets}/10`);
  }

  // Update Bowler stats Overs string
  bStats.overs = `${Math.floor(bStats.balls / 6)}.${bStats.balls % 6}`;
  sc.currentBowler.Overs = bStats.overs;
  sc.currentBowler.Runs = bStats.runs;
  sc.currentBowler.Wickets = bStats.wickets;

  // Update active bowler in sc.bowlsc (Issue 9)
  if (!sc.bowlsc) sc.bowlsc = [];
  let curBowlEntry = sc.bowlsc.find(b => String(b.id) === String(room.currentBowler));
  if (!curBowlEntry) {
    curBowlEntry = { id: String(room.currentBowler), O: bStats.overs, R: bStats.runs, W: bStats.wickets, B: bStats.balls, Maidens: bStats.maidens || 0, ER: "0.0" };
    sc.bowlsc.push(curBowlEntry);
  }
  curBowlEntry.O = bStats.overs;
  curBowlEntry.R = bStats.runs;
  curBowlEntry.W = bStats.wickets;
  curBowlEntry.B = bStats.balls;
  curBowlEntry.Maidens = bStats.maidens || 0;
  curBowlEntry.ER = bStats.balls > 0 ? ((bStats.runs / (bStats.balls / 6))).toFixed(1) : "0.0";

  // Push outcome to last6 (Issue 9, max 6 items)
  if (!sc.inningsInfo.last6) sc.inningsInfo.last6 = [];
  let ballSymbol = String(outcome.runs);
  if (outcome.isWicket) {
    ballSymbol = "W";
  } else if (outcome.isExtra) {
    const ext = (outcome.extraType || "").toLowerCase();
    if (ext.includes("wide")) ballSymbol = "WD";
    else if (ext.includes("no") || ext.includes("noball")) ballSymbol = "NB";
    else if (ext.includes("leg")) ballSymbol = "LB";
    else ballSymbol = String(outcome.runs);
  }
  sc.inningsInfo.last6.push(ballSymbol);
  if (sc.inningsInfo.last6.length > 6) {
    sc.inningsInfo.last6 = sc.inningsInfo.last6.slice(-6);
  }

  // Update Innings Overs string
  sc.inningsInfo.Overs = `${Math.floor(sc.inningsInfo.Balls / 6)}.${sc.inningsInfo.Balls % 6}`;

  // Rotate strike on odd runs if legal ball and no wicket
  if (outcome.isLegalBall && !outcome.isWicket && (outcome.runs % 2 === 1)) {
    const tmp = sc.onStrikeBatsman;
    sc.onStrikeBatsman = sc.nonStriker;
    sc.nonStriker = tmp;
    room.onStrikeBatsman = sc.onStrikeBatsman.player_id;
    room.nonStriker = sc.nonStriker.player_id;
  }

  room.ballPending = false;

  // Broadcast ON_PLAY_SHOT with 100% consistent animation and scorecard data
  io.to(room.roomId).emit('ON_PLAY_SHOT', {
    gameID: room.roomId,
    roomId: room.roomId,
    dices: outcome.dices,
    dice1: outcome.dices.dice1,
    dice2: outcome.dices.dice2,
    sum: outcome.sum,
    runs: outcome.runs,
    isWicket: outcome.isWicket,
    isExtra: outcome.isExtra,
    extraType: outcome.extraType,
    rollAgain: outcome.rollAgain,
    soundId: outcome.soundId,
    LEDMsg: outcome.LEDMsg,
    scorecard: sc,
    bId: String(room.onStrikeBatsman),
    batsc: sc.batsc,
    eventID: nextEventId()
  });

  // Second innings chase check
  if (room.currentInnings === 2 && sc.inningsInfo.Total >= room.target) {
    console.log(`[Chase Successful] Target ${room.target} achieved! Total: ${sc.inningsInfo.Total}`);
    room.registerTimer(() => {
      endMatch(room, room.battingUserId, "chase_successful", {
        wickets: Math.max(0, (room.overCount === 1 ? 2 : 10) - sc.inningsInfo.Wickets),
        balls: Math.max(0, room.maxBalls - sc.inningsInfo.Balls),
        runs: 0
      });
    }, 1500);
    return;
  }

  const maxWickets = room.overCount === 1 ? 2 : 10;
  const maxOversReached = room.legalBallsInOver >= 6 && Math.floor(sc.inningsInfo.Balls / 6) >= room.overCount;

  if (outcome.isWicket) {
    if (maxOversReached) {
      console.log(`[Innings Completed on Wicket] Max overs ${room.overCount} reached.`);
      room.registerTimer(() => scheduleNextBall(room), 1200);
      return;
    }
    if (sc.inningsInfo.Wickets >= maxWickets || getAvailableBatsmen(room, room.battingUserId).length === 0) {
      console.log(`[ALL OUT] ${sc.inningsInfo.Wickets}/${maxWickets} wickets fallen or no batsmen left!`);
      room.registerTimer(() => handleInningsEnd(room), 1200);
      return;
    }

    room.waitingForBatsman = true;
    const battingPlayer = room.players.find(p => p.id === room.battingUserId);

    if (battingPlayer && battingPlayer.isBot) {
      room.registerTimer(() => {
        handleNewBatsmanSelection(room, null);
      }, 2000);
    } else {
      // Prompt human player to choose new batsman
      io.to(room.roomId).emit('SELECT_PLAYERS', {
        gameID: room.roomId,
        roomId: room.roomId,
        availableBatsmen: getAvailableBatsmen(room, room.battingUserId),
        scorecard: sc
      });
      io.to(room.roomId).emit('BAT_BOWL_SELECTION', {
        gameID: room.roomId,
        roomId: room.roomId,
        batsmanSelected: false,
        bowlerSelected: true,
        isWicket: true,
        availableBatsmen: getAvailableBatsmen(room, room.battingUserId),
        scorecard: sc,
        eventID: nextEventId()
      });
      // Safety auto-pick if human doesn't choose within 15 seconds
      room.batsmanSelectionTimer = room.registerTimer(() => {
        if (room.waitingForBatsman) {
          console.log(`[Batsman Selection Timeout] Auto-selecting next available batsman`);
          handleNewBatsmanSelection(room, null);
        }
      }, 15000);
    }
  } else {
    room.registerTimer(() => scheduleNextBall(room), 1800);
  }
}

function extractTopPerformers(sc, batUserId, bowlUserId) {
  if (!sc) return { bat: [], bowl: [] };
  const bat = (sc.batsc || [])
    .filter(p => (p.B > 0 || p.R > 0))
    .sort((a, b) => (b.R || 0) - (a.R || 0))
    .slice(0, 3)
    .map(p => ({ id: String(p.id), R: p.R || 0, B: p.B || 0, isNO: !p.Howout, userId: batUserId }));
  const bowl = (sc.bowlsc || [])
    .filter(p => (p.B > 0 || p.R > 0 || p.W > 0))
    .sort((a, b) => ((b.W || 0) - (a.W || 0)) || ((a.R || 0) - (b.R || 0)))
    .slice(0, 3)
    .map(p => ({ id: String(p.id), R: p.R || 0, W: p.W || 0, O: p.O || "0.0", userId: bowlUserId }));
  return { bat, bowl };
}

function handleSwitchInnings(room) {
  if (!room || room.currentInnings !== 1 || room.isMatchEnded) return;

  room.inn1Scorecard = JSON.parse(JSON.stringify(room.scorecard));
  room.inn1 = {
    runs: room.scorecard.inningsInfo.Total,
    wickets: room.scorecard.inningsInfo.Wickets,
    balls: room.scorecard.inningsInfo.Balls,
    overs: room.scorecard.inningsInfo.Overs,
    battingUserId: room.battingUserId,
    bowlingUserId: room.bowlingUserId,
    battingTeamId: room.battingTeamId,
    bowlingTeamId: room.bowlingTeamId
  };

  const inn1Top = extractTopPerformers(room.inn1Scorecard, room.inn1.battingUserId, room.inn1.bowlingUserId);

  room.target = room.inn1.runs + 1;
  room.currentInnings = 2;
  room.legalBallsInOver = 0;
  room.isFreeHit = false;

  // Swap Roles
  const prevBattingUser = room.battingUserId;
  const prevBowlingUser = room.bowlingUserId;
  const prevBattingTeam = room.battingTeamId;
  const prevBowlingTeam = room.bowlingTeamId;

  room.battingUserId = prevBowlingUser;
  room.bowlingUserId = prevBattingUser;
  room.battingTeamId = prevBowlingTeam;
  room.bowlingTeamId = prevBattingTeam;

  // Reset Innings 2 State
  room.dismissedBatsmen = new Set();
  room.bowlerStats.clear();
  room.onStrikeBatsman = null;
  room.nonStriker = null;
  room.currentBowler = null;
  room.ballPending = false;
  room.waitingForBatsman = false;
  room.openingOverScheduled = false;
  room.isOverDeliveryActive = false;

  const availableBatsmen = getAvailableBatsmen(room, room.battingUserId);
  const b1 = availableBatsmen[0];
  const b2 = availableBatsmen[1] || availableBatsmen[0];
  const availableBowlers = getAvailableBowlers(room, room.bowlingUserId);
  const bowlerId = availableBowlers[availableBowlers.length - 1] || availableBowlers[0];

  room.onStrikeBatsman = b1;
  room.nonStriker = b2;
  room.currentBowler = bowlerId;

  room.scorecard = createInitialScorecard(room, b1, b2, bowlerId);
  room.scorecard.inningsInfo.target = room.target;
  room.scorecard.inningsInfo.currentInnings = 2;

  console.log(`[SWITCH_INNINGS] Target: ${room.target}, Batting: ${room.battingUserId}, Bowling: ${room.bowlingUserId}`);

  io.to(room.roomId).emit('SWITCH_INNINGS', {
    gameID: room.roomId,
    roomId: room.roomId,
    target: room.target,
    newInnings: { AllottedOvers: room.overCount },
    isSwitchInnings: true,
    BattingPlayerId: room.battingUserId,
    battingUserId: room.battingUserId,
    BowlingPlayerId: room.bowlingUserId,
    bowlingUserId: room.bowlingUserId,
    battingTeamId: room.battingTeamId,
    Battingteam: room.battingTeamId,
    bowlingTeamId: room.bowlingTeamId,
    Bowlingteam: room.bowlingTeamId,
    scorecard: {
      Total: room.inn1.runs,
      Wickets: room.inn1.wickets,
      Overs: room.inn1.overs
    },
    topPerformers: inn1Top,
    summary: {
      [room.inn1.battingUserId]: { Total: room.inn1.runs, Wickets: room.inn1.wickets, Overs: room.inn1.overs },
      [room.inn1.bowlingUserId]: { Total: 0, Wickets: 0, Overs: "0.0" }
    },
    eventID: nextEventId()
  });

  // Wait for player to click CONTINUE & pick opening batsman/bowler, with 120s AFK safety fallback
  if (room.inn2FallbackTimer) {
    clearTimeout(room.inn2FallbackTimer);
    room.inn2FallbackTimer = null;
  }
  room.inn2FallbackTimer = room.registerTimer(() => {
    if (room.currentInnings === 2 && !room.openingOverScheduled && !room.isMatchEnded && (!room.scorecard || !room.scorecard.inningsInfo || room.scorecard.inningsInfo.Balls === 0) && !room.ballPending) {
      room.openingOverScheduled = true;
      io.to(room.roomId).emit('BATSMAN_SELECTED', { gameID: room.roomId, roomId: room.roomId, scorecard: room.scorecard });
      io.to(room.roomId).emit('BOWLER_SELECTED', { gameID: room.roomId, roomId: room.roomId, scorecard: room.scorecard });
      room.registerTimer(() => startOverDelivery(room), 800);
    }
  }, 120000);
}

function handleInningsEnd(room) {
  if (room.currentInnings === 1) {
    handleSwitchInnings(room);
  } else {
    const sc = room.scorecard;
    if (sc.inningsInfo.Total >= room.target) {
      endMatch(room, room.battingUserId, "chase_successful", {
        wickets: Math.max(0, (room.overCount === 1 ? 2 : 10) - sc.inningsInfo.Wickets),
        balls: Math.max(0, room.maxBalls - sc.inningsInfo.Balls),
        runs: 0
      });
    } else if (sc.inningsInfo.Total === (room.target - 1)) {
      endMatch(room, null, "tie", { wickets: 0, balls: 0, runs: 0 });
    } else {
      endMatch(room, room.bowlingUserId, "defend_successful", {
        runs: (room.target - 1) - sc.inningsInfo.Total,
        wickets: 0,
        balls: 0
      });
    }
  }
}

function endMatch(room, winnerId, reason, winningEq = {}) {
  if (!room || room.isMatchEnded) return;
  room.isMatchEnded = true;

  room.clearAllTimers();

  const isTie = !winnerId || reason === "tie";
  const winner = room.players.find(p => p.id === winnerId);
  const loser = room.players.find(p => p.id !== winnerId);

  // Bug 1: Coin updates (never award coins unless both players exist and match actually progressed)
  const canAwardCoins = !isTie && room.players.length === 2 && room.matchStarted;
  const currentMatchKey = room.matchId || room.roomId;
  if (!processedMatches.has(currentMatchKey)) {
    processedMatches.add(currentMatchKey);
    // Bug 10: Prune processedMatches to prevent memory growth (cap at 1000)
    if (processedMatches.size > 1000) {
      const arr = Array.from(processedMatches);
      processedMatches = new Set(arr.slice(arr.length - 1000));
    }

    if (canAwardCoins) {
      if (winner && !winner.isBot) {
        const wProfile = getOrCreateUser(winner.id);
        wProfile.totalCoins += 180;
        wProfile.totalWin += 1;
        wProfile.totalGames += 1;
        wProfile.points += 50;
      }
      if (loser && !loser.isBot) {
        const isBotMatch = room.players.some(p => p.isBot);
        if (!isBotMatch) {
          const lProfile = getOrCreateUser(loser.id);
          lProfile.totalCoins = Math.max(0, lProfile.totalCoins - 200);
          lProfile.totalLoss += 1;
          lProfile.totalGames += 1;
        }
      }
    } else if (isTie && room.players.length === 2 && room.matchStarted) {
      for (const p of room.players) {
        if (!p.isBot) {
          const uProfile = getOrCreateUser(p.id);
          uProfile.totalTie += 1;
          uProfile.totalGames += 1;
        }
      }
    }
    saveDatabase();
  }

  if (room.scorecard) {
    room.inn2 = {
      runs: room.scorecard.inningsInfo.Total,
      wickets: room.scorecard.inningsInfo.Wickets,
      balls: room.scorecard.inningsInfo.Balls,
      overs: room.scorecard.inningsInfo.Overs,
      battingUserId: room.battingUserId,
      bowlingUserId: room.bowlingUserId,
      target: room.target
    };
  }

  console.log(`[MATCH_END] Room ${room.roomId}: Winner=${winnerId || 'TIE'}, Reason=${reason}`);

  const summaryByUser = {};
  if (room.inn1 && room.inn1.battingUserId) {
    summaryByUser[room.inn1.battingUserId] = {
      Total: room.inn1.runs || 0,
      Wickets: room.inn1.wickets || 0,
      Overs: room.inn1.overs || "0.0"
    };
  }
  if (room.inn2 && room.inn2.battingUserId) {
    summaryByUser[room.inn2.battingUserId] = {
      Total: room.inn2.runs || 0,
      Wickets: room.inn2.wickets || 0,
      Overs: room.inn2.overs || "0.0"
    };
  }
  for (const pl of room.players) {
    if (!summaryByUser[pl.id]) {
      summaryByUser[pl.id] = { Total: 0, Wickets: 0, Overs: "0.0" };
    }
  }
  const top1 = extractTopPerformers(room.inn1Scorecard, room.inn1 && room.inn1.battingUserId, room.inn1 && room.inn1.bowlingUserId);
  const top2 = extractTopPerformers(room.scorecard, room.battingUserId, room.bowlingUserId);

  io.to(room.roomId).emit('MATCH_END', {
    gameID: room.roomId,
    roomId: room.roomId,
    winningUserId: winnerId,
    winnerId: winnerId,
    winningTeamId: winner ? winner.teamId : null,
    isMatchTie: isTie,
    isTie: isTie,
    coinsWon: (canAwardCoins && !isTie) ? 180 : 0,
    matchId: currentMatchKey,
    coinsLost: (canAwardCoins && !isTie) ? 200 : 0,
    winningEq: {
      wickets: winningEq.wickets || 0,
      balls: winningEq.balls || 0,
      runs: winningEq.runs || 0
    },
    scorecard: room.scorecard,
    inn1: room.inn1Scorecard || null,
    inn2: room.scorecard || null,
    summary: summaryByUser,
    topPerformers: {
      bat: (top1.bat || []).concat(top2.bat || []),
      bowl: (top1.bowl || []).concat(top2.bowl || [])
    },
    reason: reason,
    resultMessage: reason,
    soundId: isTie ? "tie" : "victory",
    eventID: nextEventId()
  });

  // Bug 6: Track room cleanupTimer (60s window for rematch)
  if (room.cleanupTimer) clearTimeout(room.cleanupTimer);
  room.cleanupTimer = room.registerTimer(() => room.cleanup(), 60000);
}

function executeRematch(room) {
  if (!room) return;
  console.log(`[Rematch Executed] Room ${room.roomId} restarting with fresh match.`);

  room.clearAllTimers();
  room.rematchCount = (room.rematchCount || 0) + 1;
  room.matchId = `${room.roomId}_rematch_${room.rematchCount}`;
  room.legalBallsInOver = 0;
  room.isFreeHit = false;
  room.currentInnings = 1;
  room.target = null;
  room.isMatchEnded = false;
  room.matchStarted = false;
  room.ballPending = false;
  room.waitingForBatsman = false;
  room.isOverDeliveryActive = false;
  room.openingOverScheduled = false;
  room.dismissedBatsmen = new Set();
  room.bowlerStats.clear();
  room.scorecard = null;
  room.rematchRequests = new Set();

  // Reset toss and player match state cleanly (Issue 2)
  room.tossCompleted = false;
  room.tossWinner = null;
  room.tossPromptSent = true;
  room.battingUserId = null;
  room.bowlingUserId = null;
  room.battingTeamId = null;
  room.bowlingTeamId = null;
  room.onStrikeBatsman = null;
  room.nonStriker = null;
  room.currentBowler = null;
  room.lastOverBowlerId = null;

  room.inn1 = { runs: 0, wickets: 0, balls: 0, overs: "0.0", battingUserId: null, bowlingUserId: null };
  room.inn2 = { runs: 0, wickets: 0, balls: 0, overs: "0.0", battingUserId: null, bowlingUserId: null, target: null };

  io.to(room.roomId).emit('REMATCH_SUCCESS', {
    gameID: room.roomId,
    roomId: room.roomId,
    overs: room.overCount,
    players: {
      player1Info: { id: room.players[0].id, userName: room.players[0].name, teamId: room.players[0].teamId, profilePic: './images/avatar/0.png' },
      player2Info: { id: room.players[1].id, userName: room.players[1].name, teamId: room.players[1].teamId, profilePic: './images/avatar/1.png' }
    }
  });

  room.registerTimer(() => {
    room.tossCaller = room.players[0].id;
    io.to(room.roomId).emit('CALL_FOR_TOSS', {
      caller: room.tossCaller,
      venueId: 48,
      gameID: room.roomId,
      roomId: room.roomId
    });
  }, 1200);
}

// ---------------------------------------------------------------------------
// SERVER STARTUP
// ---------------------------------------------------------------------------
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🏏 Lockdown Cricket Cloud Engine v3.5 (MASTER VERIFIED)`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`⚡ Sockets: READY on path '/ldsocket' (EIO3 Enabled)`);
  console.log(`🏏 Real Human Matchmaking + Fallback: ACTIVE`);
  console.log(`🏏 Dynamic Squads + Turn Protection: ACTIVE`);
  console.log(`💾 Persistent JSON Database: ACTIVE`);
  console.log(`=======================================================`);
});
