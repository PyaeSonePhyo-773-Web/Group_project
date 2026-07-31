# FridgeChef

FridgeChef is a Japanese/English meal-planning web application. Users can track
food in their fridge, discover recipes based on available ingredients, build a
weekly meal plan, and maintain a shopping list.

The application uses a multi-page HTML/CSS/JavaScript frontend, a small PHP JSON
API, MySQL for persistence, and [TheMealDB](https://www.themealdb.com/api.php)
for recipe data.

## Features

- Account registration, login, logout, and PHP session authentication
- Per-user fridge inventory with `in stock`, `running low`, and `out of stock`
  states
- Recipe search by meal name or ingredient
- Japanese search-term normalization for common meals and ingredients
- Recipe suggestions matched against the user's fridge
- Recipe detail views with ingredient availability checks
- Weekly breakfast, lunch, and dinner planning
- Automatic weekly meal-plan generation
- Shopping-list tracking and moving purchased ingredients into the fridge
- Japanese and English UI preference stored in `localStorage`
- Responsive navigation and scroll animations

## Technology

| Layer | Technology |
| --- | --- |
| Frontend | HTML5, CSS3, vanilla JavaScript |
| Backend | PHP with PDO |
| Database | MySQL/MariaDB using `utf8mb4` |
| Authentication | PHP sessions and bcrypt password hashes |
| Recipe provider | TheMealDB public API |
| Fonts | Google Fonts |

There is no package manager, build step, or JavaScript framework.

## Project structure

```text
.
├── api/
│   ├── auth.php           # Registration, login, logout, and current user
│   ├── config.php         # PDO connection, JSON responses, and auth helper
│   ├── fridge.php         # Fridge and shopping-list operations
│   └── meals.php          # Weekly meal-plan operations
├── project/
│   ├── images/
│   │   ├── cook.mp4
│   │   ├── recipe.mp4
│   │   └── shopping.mp4
│   ├── home.html          # Landing page and authentication UI
│   ├── receipe.html       # Fridge and recipe discovery page
│   ├── meal-plan.html     # Weekly planner
│   ├── shopping_list.html # Shopping list and recipe details
│   ├── lang.js            # English/Japanese translations and selector
│   ├── scroll-effects.js  # Shared viewport animations
│   └── *.css              # Page and shared styles
├── database.sql           # Base database schema
├── fridgechef.sql         # Base schema plus recipe metadata columns
├── SETUP.md               # Older deployment notes
└── README.md
```

> `receipe.html` is intentionally spelled this way in the current code. All
> navigation links depend on that filename. Rename it only after updating every
> reference.

## Architecture

The browser loads pages from `project/` and calls PHP endpoints in the sibling
`api/` directory using relative URLs such as `../api/auth.php`. Except for the
home page, pages check the current session on load and redirect unauthenticated
users to `home.html`.

```text
Browser pages in project/
  ├── auth and user session ─────────> api/auth.php
  ├── fridge and shopping list ──────> api/fridge.php
  ├── weekly meal plan ──────────────> api/meals.php
  └── recipe search/details ─────────> TheMealDB
                                          |
PHP API ── PDO prepared statements ──> MySQL
```

All application API endpoints return JSON. Fridge, shopping, and meal-plan
records are scoped to the authenticated `user_id`.

## Database model

The schema contains four primary tables:

| Table | Purpose |
| --- | --- |
| `users` | Names, unique email addresses, bcrypt hashes, and creation dates |
| `fridge_items` | Per-user ingredients and stock status |
| `meal_plans` | One recipe per user, week, and day/meal slot |
| `shopping_list` | Per-user items with urgent and checked flags |

`meal_plans` has a unique key on `(user_id, week_key, day_slot)`. Saving the same
slot again updates its recipe instead of creating a duplicate.

`fridgechef.sql` additionally adds `recipe_name`, `recipe_img`, and `recipe_id`
to `shopping_list`. See [Current limitations](#current-limitations) before
depending on those fields.

## Requirements

- Apache or another web server configured to execute PHP
- PHP 7.4 or newer with:
  - PDO
  - `pdo_mysql`
  - sessions
- MySQL 5.7+, MySQL 8+, or a compatible MariaDB release
- Internet access in the browser for TheMealDB, Google Fonts, and page videos

XAMPP is the simplest local option on Windows.

## Local setup

### 1. Put the repository under the web root

For XAMPP on Windows, a typical location is:

```text
C:\xampp\htdocs\fridgechef\
```

Keep `api/` and `project/` as sibling directories:

```text
fridgechef/
├── api/
└── project/
```

Do not open the HTML files directly with a `file://` URL. PHP, sessions, and API
requests require a web server.

### 2. Create the database

Import `database.sql` using phpMyAdmin or the MySQL client:

```bash
mysql -u root -p < database.sql
```

This creates the `fridgechef` database and its four tables.

If recipe-group metadata is required for shopping-list development, also apply
the three `ALTER TABLE` statements at the end of `fridgechef.sql`. Do not import
both complete files into a populated database without reviewing those
statements.

### 3. Configure the connection

Edit `api/config.php`:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'fridgechef');
define('DB_USER', 'root');
define('DB_PASS', '');
```

The committed file currently contains local development credentials. Replace
them with values for your environment.

### 4. Start the application

Start Apache and MySQL, then visit:

```text
http://localhost/fridgechef/project/home.html
```

Create an account or sign in. Registration automatically seeds sample fridge
and shopping-list records for the new user.

## API reference

Requests that mutate data use JSON bodies:

```http
Content-Type: application/json
```

All endpoints except registration and login require a valid PHP session cookie.

### Authentication: `api/auth.php`

| Method | Action/query | Description |
| --- | --- | --- |
| `POST` | `action: "register"` | Create a user and seed initial data |
| `POST` | `action: "login"` | Verify credentials and start a session |
| `POST` | `action: "logout"` | Destroy the session |
| `GET` | `?action=me` | Return the authenticated user |

Registration body:

```json
{
  "action": "register",
  "name": "Example User",
  "email": "user@example.com",
  "password": "at-least-6-characters"
}
```

### Fridge and shopping list: `api/fridge.php`

| Method | Action/query | Description |
| --- | --- | --- |
| `GET` | `?type=fridge` | List the current user's fridge items |
| `GET` | `?type=shop` | List the current user's shopping items |
| `POST` | `add_item` | Add a fridge item |
| `POST` | `update_status` | Change status to `ok`, `low`, or `miss` |
| `POST` | `delete_item` | Delete a fridge item |
| `POST` | `add_shop` | Add a shopping item |
| `POST` | `check_shop` | Check or uncheck a shopping item |
| `POST` | `delete_shop` | Delete a shopping item |

Example:

```json
{
  "action": "add_item",
  "emoji": "🥕",
  "name": "Carrots (4 pcs)",
  "status": "ok"
}
```

### Meal plans: `api/meals.php`

| Method | Action/query | Description |
| --- | --- | --- |
| `GET` | `?week_key=2026-W31` | Load all meals for a week |
| `POST` | `save` | Insert or replace one meal slot |
| `POST` | `delete` | Delete one meal slot |
| `POST` | `clear` | Delete every meal in a week |

Example:

```json
{
  "action": "save",
  "week_key": "2026-W31",
  "day_slot": "Mon-Dinner",
  "recipe_key": "chicken_curry"
}
```

## Localization

`project/lang.js` contains the `en` and `jp` dictionaries. The selected value is
stored under `fc_lang` in browser `localStorage`.

Static elements can use:

```html
<span data-lang="nav_recipes">Recipes</span>
<input data-lang-ph="search_placeholder">
```

Dynamic JavaScript can use:

```javascript
t('in_stock')
```

The recipe page maps common Japanese recipe and ingredient terms to English
before querying TheMealDB. The original Japanese query remains visible in the
UI.

## Development notes

- Most page behavior is currently written as inline JavaScript inside each HTML
  file.
- Some page-specific CSS is inline, while larger stylesheets are separate.
- There is repeated modal, navigation, toast, and API-request logic across
  pages. A future refactor could move these into shared modules.
- TheMealDB calls are made from the browser, not proxied through PHP.
- `lang.js` is loaded twice by `shopping_list.html`; its initialization guards
  against duplicating the language selector, but the second include is
  unnecessary.
- There is no automated test suite or lint configuration. Validate changes in a
  browser and run PHP/JavaScript syntax checks where available.

Useful syntax checks:

```bash
php -l api/config.php
php -l api/auth.php
php -l api/fridge.php
php -l api/meals.php
node --check project/lang.js
```

## Current limitations

- TheMealDB generally returns English recipe names, ingredients, and
  instructions. Japanese query normalization improves search but does not
  translate returned recipe content.
- `shopping_list.html` sends recipe metadata when adding missing ingredients,
  and `fridgechef.sql` defines corresponding columns. However,
  `api/fridge.php` currently neither writes nor returns `recipe_name`,
  `recipe_img`, or `recipe_id`. Recipe-based shopping-list grouping therefore
  falls back to “other ingredients.”
- `database.sql` and `fridgechef.sql` are duplicate schemas with the metadata
  difference described above. They should eventually be consolidated into a
  versioned migration.
- Database credentials are constants in a web-accessible PHP file. Production
  deployments should load secrets from environment variables or a protected
  configuration file.
- CORS currently allows every origin. For production, restrict it to the
  deployed frontend origin and review credential handling.
- Authentication has no CSRF protection, login throttling, email verification,
  or password-reset flow.
- User-generated and third-party values are interpolated into HTML in several
  places. Escape output before treating the application as production-ready.

## Troubleshooting

| Problem | Check |
| --- | --- |
| Database connection failed | Credentials in `api/config.php`, MySQL status, and database name |
| `Not authenticated` response | Log in first and confirm browser cookies/PHP sessions are enabled |
| Protected page redirects to home | The session is missing or `api/auth.php?action=me` is failing |
| Recipe search fails | Browser internet access and TheMealDB availability |
| Japanese query returns nothing | Add the term to `MEALDB_JA_TERMS` in `receipe.html` |
| API returns 404 | Preserve the sibling `project/` and `api/` directory layout |
| HTML works but PHP does not | Use an HTTP server with PHP; do not open files directly |
| Japanese text is garbled | Serve files as UTF-8 and keep the MySQL connection on `utf8mb4` |

## Production checklist

- Move database credentials out of source control
- Enable HTTPS and secure session-cookie settings
- Restrict CORS
- Add CSRF protection and authentication rate limiting
- Escape dynamic HTML and validate request sizes/formats
- Consolidate the SQL schema and add migrations
- Add server-side logging without exposing database errors to clients
- Add automated API and browser tests

## License

No license file is currently included. Add one before distributing or accepting
external contributions.
