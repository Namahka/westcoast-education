# Westcoast Education

Skoluppgift: en webbplats där man kan se och boka kurser hos Westcoast Education. Byggd med HTML, CSS och JavaScript. Datan hämtas från json-server.

## Sidor

| Sida | Innehåll |
| --- | --- |
| `index.html` | Startsida med populära kurser |
| `pages/courses/courses.html` | Alla kurser |
| `pages/course/course.html` | Information om en kurs |
| `pages/booking/booking.html` | Boka en kurs (klassrum eller distans) |
| `pages/login/login.html` | Logga in och skapa konto |
| `admin/index.html` | Lägg till och ta bort kurser, lägg till lärare, byt lärare och se bokningar |

## Starta projektet

1. Installera paketen:

   ```
   npm install
   ```

2. Starta json-server:

   ```
   npx json-server db.json
   ```

   Servern körs på `http://localhost:3000`.

3. Öppna `index.html` med Live Server i VS Code.

## Bra att veta

- Inloggningen är fejkad. När man loggar in eller skapar ett konto sparas bara att man är inloggad i `localStorage`.
- Man måste vara inloggad för att kunna boka en kurs.
- Admin-sidan nås via kugghjulet i menyn.
- `db.json` ignoreras av Live Server (se `.vscode/settings.json`), så sidan laddas inte om när något sparas.
