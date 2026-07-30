# FridgeChef — PHP + MySQL Setup Guide

## Files in this folder

```
fridgechef-php/
├── index.html          ← Main app (the meal plan page)
├── database.sql        ← Run this once to create the database
└── api/
    ├── config.php      ← Database credentials (edit this!)
    ├── auth.php        ← Register, login, logout, session check
    ├── meals.php       ← Save/get/delete meal plan entries
    └── fridge.php      ← Fridge stock + shopping list
```

---

## Step 1 — Create the database

1. Open **phpMyAdmin** (on cPanel it's under Databases → phpMyAdmin)
2. Click **"New"** in the left sidebar to create a database named `fridgechef`
3. Click the **SQL tab** at the top
4. Paste the contents of `database.sql` and click **Go**

You'll see 4 tables created: `users`, `meal_plans`, `fridge_items`, `shopping_list`

---

## Step 2 — Edit database credentials

Open `api/config.php` and fill in YOUR hosting details:

```php
define('DB_HOST', 'localhost');       // almost always 'localhost'
define('DB_NAME', 'fridgechef');      // the database you created
define('DB_USER', 'your_username');   // your MySQL username (e.g. cpanelusername_fridgechef)
define('DB_PASS', 'your_password');   // your MySQL password
```

> On cPanel hosting, your database username is usually formatted as `cpanelusername_dbname`.
> You set this when creating the database in cPanel → MySQL Databases.

---

## Step 3 — Upload to your server

Upload the **entire `fridgechef-php` folder** to your hosting using:
- **File Manager** in cPanel, or
- **FTP** (FileZilla etc.)

Place it somewhere like:
```
public_html/fridgechef/
```

Your app will then be at: `https://yoursite.com/fridgechef/`

---

## Step 4 — Test it

1. Open `https://yoursite.com/fridgechef/` in your browser
2. You should see the **Sign in / Create account** screen
3. Create an account — this saves to your MySQL database
4. Add a meal → it saves to `meal_plans` table instantly
5. Refresh the page → your meal is still there ✅
6. Open on your phone → same data ✅

---

## Testing the API directly

You can test each API endpoint in your browser:

```
https://yoursite.com/fridgechef/api/auth.php?action=me
→ Returns: { "error": "Not authenticated" }  (before login — correct!)

After logging in:
→ Returns: { "user": { "id": 1, "name": "...", "email": "..." } }
```

---

## Local testing (XAMPP / MAMP)

If you want to test on your own computer before uploading:

1. Install **XAMPP** (Windows/Mac): https://www.apachefriends.org
2. Copy the `fridgechef-php` folder to `C:/xampp/htdocs/fridgechef/`
3. Start Apache and MySQL in the XAMPP Control Panel
4. Open phpMyAdmin at `http://localhost/phpmyadmin`
5. Run `database.sql` to create the tables
6. Set `DB_USER = 'root'` and `DB_PASS = ''` (XAMPP default)
7. Open `http://localhost/fridgechef/`

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Blank white page | Enable PHP errors: add `ini_set('display_errors',1);` at top of `config.php` |
| "Database connection failed" | Check your credentials in `config.php` |
| "Not authenticated" when trying to save | PHP sessions not working — check your server supports sessions |
| CORS error in browser console | Make sure you're accessing via the same domain as the API |
| 404 on API calls | Check the folder structure matches — `api/` folder must be inside `fridgechef/` |

---

## Security checklist (before going live)

- [ ] Change default XAMPP password if deploying live
- [ ] Move `config.php` credentials to environment variables or outside web root
- [ ] Enable HTTPS on your domain (free with Let's Encrypt via cPanel)
- [ ] Add rate limiting to `auth.php` to prevent brute force
- [ ] Validate and sanitise all inputs (PDO prepared statements already handle SQL injection)
