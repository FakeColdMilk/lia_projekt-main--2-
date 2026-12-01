## E-commerce Store Projekt Instruktioner

Det här projektet innefattar skapandet av en enkel e-commerce store med en produktsida, en indexsida, inloggning, och registrering. Vi kommer att använda Next.js som vårt huvudsakliga ramverk, NextAuth/BetterAuth för autentisering, TailwindCSS för styling, du kan använda shadcn eller annat for komponenter. Produktdatan kommer att hämtas från en WooCommerce API tillgänglig på `shop.programutvecklare.com`. 

## Api Nycklar för WooCommerce får du av din lärare.

### Förberedelser

1. Se till att du har Node.js installerat på din utvecklingsmiljö.



### Konfigurera med NextAuth eller BetterAuth

Följ instruktionerna från endera NextAuth eller BetterAuth för att konfigurera autentisering.
https://better-auth.vercel.app/docs/installation
https://next-auth.js.org/getting-started/example


## Databas Överblick

Databasen för e-commerce projektet kommer att innehålla åtminstone två huvudtabeller: `users` och `orders`. Här finns ett exempel på tabellerna och deras fält.

### Users Tabell

| Fält     | Datatyp         | Beskrivning                |
|----------|-----------------|----------------------------|
| id       | INT PRIMARY KEY | Unikt identifieringsnummer |
| name     | VARCHAR         | Användarens namn           |
| email    | VARCHAR         | Användarens e-postadress   |
| password | VARCHAR         | Användarens lösenord       |

### Orders Tabell

| Fält        | Datatyp         | Beskrivning                            |
|-------------|-----------------|----------------------------------------|
| id          | INT PRIMARY KEY | Unikt identifieringsnummer             |
| userid      | INT             | Referens till användarens id           |
| product     | VARCHAR         | Produktnamn eller -id                  |
| amount      | INT             | Antal produkter                        |
| payment_method | VARCHAR      | Betalningsmetod (t.ex., kreditkort, PayPal) |

### Relationsbeskrivning

- **Users ↔ Orders**: En användare kan ha flera ordrar, men varje order är kopplad till exakt en användare. Detta är en relation mellan `users` och `orders`, där `userid` i `orders`-tabellen fungerar som en främmande nyckel "foreign key" som refererar till `id` i `users`-tabellen.

### Kom ihåg

- **Dataskydd**: Det är viktigt att lösenord lagras på ett säkert sätt, helst genom hashing med en stark algoritm, som bcrypt.



### Skapa Gränssnittskomponenter

Använd Material-UI och TailwindCSS för att skapa UI-komponenter.
| Sidnamn              | Beskrivning                                      | URL-sökväg        |
|----------------------|--------------------------------------------------|-------------------|
| Hem/Index            | Huvudsida med översikt av produkter.             | `/`               |
| Produkter            | Lista över alla produkter.                       | `/produkter`      |
| Enskild Produkt      | Detaljsida för en specifik produkt.              | `/produkter/[id]` |
| Logga In             | Sidan för användarinloggning.                    | `/login`          |
| Registrera           | Sidan för att skapa ett nytt användarkonto.      | `/register`       |
| Orderhistorik        | Visa användarens tidigare ordrar.                | `/orders`         |

Denna tabell beskriver de grundläggande sidorna som behövs för e-commerce store projektet. Varje sida har en unik URL-sökväg som gör det enkelt för användare att navigera genom webbplatsen.



### Steg 5: Anslut till WooCommerce API

Använd `fetch` för att hämta produktdatan från WooCommerce API. Visa produkterna på indexsidan och produktsidan.
- Du behöver api nycklar för att ansluta till WooCommerce API. Fråga efter api nycklar av din lärare.
- Det finns färdigt kod för att ansluta till WooCommerce API i `lib/woocommerce.ts`.
- [WooCommerce REST API](https://woocommerce.github.io/woocommerce-rest-api-docs/)
- När du hämtar produktdatan, kommmer du att få en array av produkter som innehåller massa av data. Loopa igenom arrayen och visa varje produkt på indexsidan. Använd bara de du behöver..


### Bonus: Anpassa och Utöka

- Lägg till en administrationspanel där du kan logga in och ändra produkter direkt i WooCommerce.
- Utforska att lägga till fler funktioner som en kundvagn, önskelista, eller användarrecensioner.

## Bedömning

| Vitsord         | Krav                                                                  |
|-------------    |-----------------------------------------------------------------------|
| Nöjaktiga&nbsp;1|  - Styla index och produkter sidan.                              |
|                 |  - Skapat en databas för denna "store".
|                 |  - Börjat på med Backend (t.ex. "connection" till databasen). 
| Nöjaktiga&nbsp;2|  - Stylat alla sidor.                
|                 |  - På första sidan visas alla produkter från WooCommerce API.
|                 |  
| Goda&nbsp;3     |                               
|                 |  
| Goda&nbsp;4     |  - Login och register ska    skapas.                                    
|                 |  - Login kollar om användaren finns i databasen och matchar.
|                 |  - Register skapar en ny användare som sparas i databasen.
| Berömliga&nbsp;5|  - När man loggar in behöver man spara userId i cookie/Localstorage.
|                 |  - När man gör en order sparas även userID från cookie/LocalStorage.
|                 |  - På profile synns endast orders som har samma userID.
|                 |  - Admin page kollar om användare är admin, users.isAdmin== 1.
|                 |  - Endast användare med admin rättigheter kan besöka admin sidan.


Lycka till med ditt projekt!
