<?php
// ============================================================
//  api/fridge.php  — fridge stock + shopping list
//  GET  ?type=fridge                 → list fridge items
//  GET  ?type=shop                   → list shopping items
//  POST { action:"add_item", emoji, name, status }   → add fridge item
//  POST { action:"update_status", id, status }       → ok|low|miss
//  POST { action:"delete_item", id }                 → remove fridge item
//  POST { action:"add_shop", item, is_urgent }       → add to shopping list
//  POST { action:"check_shop", id, checked }         → tick checkbox
//  POST { action:"delete_shop", id }                 → remove shopping item
// ============================================================

require_once __DIR__ . '/config.php';
setHeaders();

$userId = requireAuth();
$db     = getDB();
$method = $_SERVER['REQUEST_METHOD'];

// ── GET ───────────────────────────────────────────────────────
if ($method === 'GET') {
    $type = $_GET['type'] ?? 'fridge';

    if ($type === 'fridge') {
        $stmt = $db->prepare(
            'SELECT id, emoji, name, status FROM fridge_items WHERE user_id = ? ORDER BY id'
        );
        $stmt->execute([$userId]);
        respond(['fridge' => $stmt->fetchAll()]);
    }

    if ($type === 'shop') {
        $stmt = $db->prepare(
            'SELECT id, item, is_urgent, is_checked FROM shopping_list
             WHERE user_id = ? ORDER BY id'
        );
        $stmt->execute([$userId]);
        respond(['shop' => $stmt->fetchAll()]);
    }

    respond(['error' => 'type must be fridge or shop'], 400);
}

// ── POST ──────────────────────────────────────────────────────
if ($method === 'POST') {
    $body   = json_decode(file_get_contents('php://input'), true) ?? [];
    $action = $body['action'] ?? '';

    switch ($action) {

        // Add a new fridge item
        case 'add_item':
            $emoji  = $body['emoji']  ?? '🥄';
            $name   = trim($body['name']   ?? '');
            $status = $body['status'] ?? 'ok';

            if (!$name) respond(['error' => 'name required'], 400);
            if (!in_array($status, ['ok','low','miss'])) $status = 'ok';

            $stmt = $db->prepare(
                'INSERT INTO fridge_items (user_id, emoji, name, status) VALUES (?, ?, ?, ?)'
            );
            $stmt->execute([$userId, $emoji, $name, $status]);
            respond(['success' => true, 'id' => (int) $db->lastInsertId()]);
            break;

        // Update a fridge item status (ok / low / miss)
        case 'update_status':
            $id     = (int) ($body['id']     ?? 0);
            $status = $body['status'] ?? '';
            if (!$id || !in_array($status, ['ok','low','miss']))
                respond(['error' => 'id and valid status required'], 400);

            $stmt = $db->prepare(
                'UPDATE fridge_items SET status = ? WHERE id = ? AND user_id = ?'
            );
            $stmt->execute([$status, $id, $userId]);
            respond(['success' => true]);
            break;

        // Delete a fridge item
        case 'delete_item':
            $id = (int) ($body['id'] ?? 0);
            if (!$id) respond(['error' => 'id required'], 400);

            $stmt = $db->prepare(
                'DELETE FROM fridge_items WHERE id = ? AND user_id = ?'
            );
            $stmt->execute([$id, $userId]);
            respond(['success' => true]);
            break;

        // Add item to shopping list
        case 'add_shop':
            $item   = trim($body['item']      ?? '');
            $urgent = (int) ($body['is_urgent'] ?? 0);
            if (!$item) respond(['error' => 'item required'], 400);

            $stmt = $db->prepare(
                'INSERT INTO shopping_list (user_id, item, is_urgent) VALUES (?, ?, ?)'
            );
            $stmt->execute([$userId, $item, $urgent]);
            respond(['success' => true, 'id' => (int) $db->lastInsertId()]);
            break;

        // Tick / untick shopping item
        case 'check_shop':
            $id      = (int) ($body['id']      ?? 0);
            $checked = (int) ($body['checked'] ?? 0);
            if (!$id) respond(['error' => 'id required'], 400);

            $stmt = $db->prepare(
                'UPDATE shopping_list SET is_checked = ? WHERE id = ? AND user_id = ?'
            );
            $stmt->execute([$checked, $id, $userId]);
            respond(['success' => true]);
            break;

        // Delete shopping item
        case 'delete_shop':
            $id = (int) ($body['id'] ?? 0);
            if (!$id) respond(['error' => 'id required'], 400);

            $stmt = $db->prepare(
                'DELETE FROM shopping_list WHERE id = ? AND user_id = ?'
            );
            $stmt->execute([$id, $userId]);
            respond(['success' => true]);
            break;

        default:
            respond(['error' => 'Unknown action'], 400);
    }
}

respond(['error' => 'Method not allowed'], 405);