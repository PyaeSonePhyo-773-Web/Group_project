<?php
// ============================================================
//  api/auth.php
//  Actions: register | login | logout | me
//  POST body (JSON): { "action": "login", "email": "...", "password": "..." }
// ============================================================

require_once __DIR__ . '/config.php';
setHeaders();

$body   = json_decode(file_get_contents('php://input'), true) ?? [];
$action = $body['action'] ?? $_GET['action'] ?? '';

switch ($action) {

    // ── REGISTER ─────────────────────────────────────────────
    case 'register':
        $name     = trim($body['name']     ?? '');
        $email    = trim($body['email']    ?? '');
        $password = trim($body['password'] ?? '');

        if (!$name || !$email || !$password)
            respond(['error' => 'All fields required'], 400);

        if (!filter_var($email, FILTER_VALIDATE_EMAIL))
            respond(['error' => 'Invalid email'], 400);

        if (strlen($password) < 6)
            respond(['error' => 'Password must be at least 6 characters'], 400);

        $db   = getDB();
        $stmt = $db->prepare('SELECT id FROM users WHERE email = ?');
        $stmt->execute([$email]);
        if ($stmt->fetch())
            respond(['error' => 'Email already registered'], 409);

        $hash = password_hash($password, PASSWORD_BCRYPT);
        $stmt = $db->prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
        $stmt->execute([$name, $email, $hash]);
        $userId = (int) $db->lastInsertId();

        // Seed default fridge items
        seedDefaultFridge($db, $userId);

        session_start();
        $_SESSION['user_id'] = $userId;
        respond(['success' => true, 'user' => ['id' => $userId, 'name' => $name, 'email' => $email]]);
        break;

    // ── LOGIN ────────────────────────────────────────────────
    case 'login':
        $email    = trim($body['email']    ?? '');
        $password = trim($body['password'] ?? '');

        if (!$email || !$password)
            respond(['error' => 'Email and password required'], 400);

        $db   = getDB();
        $stmt = $db->prepare('SELECT id, name, email, password FROM users WHERE email = ?');
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if (!$user || !password_verify($password, $user['password']))
            respond(['error' => 'Incorrect email or password'], 401);

        session_start();
        $_SESSION['user_id'] = $user['id'];
        unset($user['password']);
        respond(['success' => true, 'user' => $user]);
        break;

    // ── LOGOUT ───────────────────────────────────────────────
    case 'logout':
        session_start();
        session_destroy();
        respond(['success' => true]);
        break;

    // ── ME (get current user) ────────────────────────────────
    case 'me':
        $userId = requireAuth();
        $db     = getDB();
        $stmt   = $db->prepare('SELECT id, name, email, created_at FROM users WHERE id = ?');
        $stmt->execute([$userId]);
        $user = $stmt->fetch();
        if (!$user) respond(['error' => 'User not found'], 404);
        respond(['user' => $user]);
        break;

    default:
        respond(['error' => 'Unknown action'], 400);
}

// ── SEED DEFAULT FRIDGE for new users ───────────────────────
function seedDefaultFridge(PDO $db, int $userId): void {
    $defaults = [
        ['🥦', 'Broccoli',  'ok'],
        ['🥚', 'Eggs',      'ok'],
        ['🍅', 'Tomatoes',  'ok'],
        ['🥕', 'Carrots',   'ok'],
        ['🧀', 'Cheese',    'low'],
        ['🍝', 'Pasta',     'miss'],
        ['🍚', 'Rice',      'miss'],
        ['🧅', 'Onion',     'miss'],
    ];
    $stmt = $db->prepare('INSERT INTO fridge_items (user_id, emoji, name, status) VALUES (?, ?, ?, ?)');
    foreach ($defaults as [$emoji, $name, $status]) {
        $stmt->execute([$userId, $emoji, $name, $status]);
    }

    $shop = [
        ['Rice (500g)',    0],
        ['Pasta (400g)',   0],
        ['Onion x2',       0],
        ['Top up cheddar', 1],
    ];
    $stmt = $db->prepare('INSERT INTO shopping_list (user_id, item, is_urgent) VALUES (?, ?, ?)');
    foreach ($shop as [$item, $urgent]) {
        $stmt->execute([$userId, $item, $urgent]);
    }
}
