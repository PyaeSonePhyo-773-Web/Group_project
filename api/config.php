<?php
// ============================================================
//  config.php  — Database connection
//  EDIT the 4 values below to match your hosting credentials
// ============================================================

define('DB_HOST', 'localhost');       // usually 'localhost'
define('DB_NAME', 'fridgechef');      // database name you created
define('DB_USER', 'root');            // your MySQL username
define('DB_PASS', 'root');   // your MySQL password

// ── PDO connection (used by every API file) ─────────────────
function getDB(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        try {
            $pdo = new PDO(
                'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
                DB_USER,
                DB_PASS,
                [
                    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES   => false,
                ]
            );
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Database connection failed']);
            exit;
        }
    }
    return $pdo;
}

// ── CORS + JSON headers (called at top of every API file) ───
function setHeaders(): void {
    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit; // preflight
}

// ── Return JSON helper ───────────────────────────────────────
function respond(array $data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

// ── Get current user from session ───────────────────────────
function requireAuth(): int {
    session_start();
    if (empty($_SESSION['user_id'])) {
        respond(['error' => 'Not authenticated'], 401);
    }
    return (int) $_SESSION['user_id'];
}
