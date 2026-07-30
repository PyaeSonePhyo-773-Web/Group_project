<?php
// ============================================================
//  api/meals.php
//  GET  ?week_key=2026-W23          → get all meals for that week
//  POST { action:"save", week_key, day_slot, recipe_key }  → save one meal
//  POST { action:"delete", week_key, day_slot }            → remove one meal
//  POST { action:"clear",  week_key }                      → clear whole week
// ============================================================

require_once __DIR__ . '/config.php';
setHeaders();

$userId = requireAuth();
$db     = getDB();
$method = $_SERVER['REQUEST_METHOD'];

// ── GET: load week ────────────────────────────────────────────
if ($method === 'GET') {
    $weekKey = $_GET['week_key'] ?? '';
    if (!$weekKey) respond(['error' => 'week_key required'], 400);

    $stmt = $db->prepare(
        'SELECT day_slot, recipe_key FROM meal_plans
         WHERE user_id = ? AND week_key = ?'
    );
    $stmt->execute([$userId, $weekKey]);
    $rows = $stmt->fetchAll();

    // Build { "Mon-Breakfast": "frittata", ... }
    $meals = [];
    foreach ($rows as $row) {
        $meals[$row['day_slot']] = $row['recipe_key'];
    }

    respond([
        'week_key' => $weekKey,
        'meals'    => $meals,
        'count'    => count($meals),
    ]);
}

// ── POST: save / delete / clear ──────────────────────────────
if ($method === 'POST') {
    $body   = json_decode(file_get_contents('php://input'), true) ?? [];
    $action = $body['action'] ?? '';

    switch ($action) {

        case 'save':
            $weekKey   = $body['week_key']   ?? '';
            $daySlot   = $body['day_slot']   ?? '';
            $recipeKey = $body['recipe_key'] ?? '';

            if (!$weekKey || !$daySlot || !$recipeKey)
                respond(['error' => 'week_key, day_slot and recipe_key required'], 400);

            // INSERT or UPDATE (UNIQUE KEY on user_id + week_key + day_slot)
            $stmt = $db->prepare(
                'INSERT INTO meal_plans (user_id, week_key, day_slot, recipe_key)
                 VALUES (?, ?, ?, ?)
                 ON DUPLICATE KEY UPDATE recipe_key = VALUES(recipe_key)'
            );
            $stmt->execute([$userId, $weekKey, $daySlot, $recipeKey]);
            respond(['success' => true, 'saved' => "$daySlot → $recipeKey"]);
            break;

        case 'delete':
            $weekKey = $body['week_key'] ?? '';
            $daySlot = $body['day_slot'] ?? '';
            if (!$weekKey || !$daySlot) respond(['error' => 'week_key and day_slot required'], 400);

            $stmt = $db->prepare(
                'DELETE FROM meal_plans WHERE user_id = ? AND week_key = ? AND day_slot = ?'
            );
            $stmt->execute([$userId, $weekKey, $daySlot]);
            respond(['success' => true]);
            break;

        case 'clear':
            $weekKey = $body['week_key'] ?? '';
            if (!$weekKey) respond(['error' => 'week_key required'], 400);

            $stmt = $db->prepare(
                'DELETE FROM meal_plans WHERE user_id = ? AND week_key = ?'
            );
            $stmt->execute([$userId, $weekKey]);
            respond(['success' => true, 'cleared' => $weekKey]);
            break;

        default:
            respond(['error' => 'Unknown action'], 400);
    }
}

respond(['error' => 'Method not allowed'], 405);
