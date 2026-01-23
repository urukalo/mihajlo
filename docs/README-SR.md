# Dokumentacija Mihajlo Projekta

## Pregled

Ovaj projekat je platforma za hostovanje web sajta koja uključuje:
1. **Minecraft World Map SMP Web Sajt** - Glavna stranica za Minecraft server zajednicu
2. **Ping Pong Igra** - Interaktivna igrica za igranje u browseru
3. **Lična Stranica** - Jednostavna lična web stranica

## Struktura Projekta

```
mihajlo/
├── index.html          # Glavni Minecraft SMP server web sajt
├── igra.html          # Ping Pong igrica
├── dj.html            # Lična stranica
├── media/             # Folder sa resursima
│   ├── *.png         # Slike
│   ├── *.avif        # Slike
│   ├── *.webp        # Slike
│   └── style.css     # Glavni CSS fajl
├── CNAME              # Konfiguracija za custom domen
└── docs/              # Dokumentacija
```

## Brzi Start

Ovo je statički web sajt koji može biti hostovan na bilo kom web serveru ili GitHub Pages.

### Lokalni Razvoj

1. Klonirajte repozitorijum
2. Otvorite `index.html` u web browseru
3. Ne treba build proces ili zavisnosti

### GitHub Pages Deployment

Projekat je konfigurisan da koristi GitHub Pages sa custom domenom (`mihajlo.urukalo.com`).

1. Gurnite izmene u repozitorijum (push)
2. GitHub Pages će automatski deploy-ovati sajt
3. Pristupite na: https://mihajlo.urukalo.com

## Mogućnosti

### Minecraft SMP Web Sajt (index.html)
- Responsive dizajn za desktop i mobilne uređaje
- Navigacioni meni sa smooth scrolling efektom
- Prikaz informacija o serveru
- Funkcija kopiranja IP adrese u clipboard
- Sekcija sa mogućnostima servera
- Discord widget integracija
- Profili članova tima
- Informacije o povezivanju za Java i Bedrock verzije

### Ping Pong Igrica (igra.html)
- Igrica bazirana na HTML5 Canvas-u
- Igrač protiv AI-a
- Kontrole tastaturom (Strelice Gore/Dole)
- Touch kontrole za mobilne uređaje
- Jednostavan crno-beli estetski izgled

### Lična Stranica (dj.html)
- Minimalan dizajn sa plavom pozadinom
- Prikaz slike
- Sadržaj na srpskom jeziku

## Dokumentacija

Za detaljne informacije, pogledajte:
- [Dokumentacija Minecraft SMP Sajta](minecraft-smp.md)
- [Dokumentacija Ping Pong Igrice](ping-pong-game.md)
- [Vodič za Prilagođavanje](customization.md)
- [Vodič za Deployment](deployment.md)

## Korišćene Tehnologije

- HTML5
- CSS3
- JavaScript (Vanilla)
- jQuery (za UI interakcije)
- Font Awesome (ikonice)
- Bunny Fonts (Space Grotesk font)

## Kompatibilnost sa Browserima

- Moderni browseri (Chrome, Firefox, Safari, Edge)
- Mobilni browseri (iOS Safari, Chrome Mobile)
- Responsive dizajn radi na svim veličinama ekrana

## Licenca

Bazirano na [MCServer-Web-Template](https://github.com/FQQD/MCServer-Web-Template) od FQQD, editovano od strane Mihajla.

## Podrška

Za pitanja ili probleme, pridružite se Discord serveru koji je linkovan na glavnom sajtu.

---

## Kako Prilagoditi Sajt

### Promena Server IP Adrese

**Lokacija:** `index.html`

Pronađite i zamenite `play.example.com` sa vašom pravom server IP adresom:
```html
<!-- Linija 58: Prikaz IP-a u hero sekciji -->
<span class="main1_ipcopier_text1">vasa-server-adresa.com</span>

<!-- Linija 65: Funkcija za kopiranje -->
navigator.clipboard.writeText("vasa-server-adresa.com");

<!-- Linija 210: Java informacije o povezivanju -->
<a>vasa-server-adresa.com</a>
```

### Promena Brenda

#### Promena Naslova Sajta
**Lokacija:** `index.html` (linija 7)
```html
<title>Ime Vašeg Servera</title>
```

#### Promena Loga
Zamenite ove fajlove u `media/` folderu:
- `logo_small.png` - Mali logo za navigacionu traku
- `logo.png` - Veliki logo (po potrebi)

### Discord Integracija

#### Discord Widget
**Lokacija:** `index.html` (linija 132)
```html
<iframe class="main4_dc_widget" 
        src="https://discord.com/widget?id=VAŠ_SERVER_ID&theme=dark"
        width="350" height="500"></iframe>
```

#### Discord Pozivnica
**Lokacija:** `index.html` (linija 136)
```html
<a href="https://discord.gg/VAŠ-INVITE-KOD" class="main4_dc_button_a">
```

### Promena Članova Tima

Pronađite sekciju sa članovima tima (linije 145-196) i ažurirajte:
- Ime
- Opis
- Avatar sliku
- Linkove

### Boje i Stilovi

**Lokacija:** `media/style.css`

Pronađite i ažurirajte vrednosti boja prema vašim željama.

## Deployment

### GitHub Pages (Preporučeno)

1. Idite na Settings vašeg repozitorijuma
2. Kliknite na Pages sekciju
3. Izaberite branch (obično `main`)
4. Sačuvajte izmene
5. Sajt će biti dostupan na: `https://username.github.io/ime-repozitorijuma`

### Custom Domen

Ako imate sopstveni domen:

1. Dodajte domen u GitHub Pages podesavanjima
2. Kreirajte ili ažurirajte `CNAME` fajl sa vašim domenom
3. Konfigurišite DNS zapise kod vašeg provajdera

**Za root domen (primer.com):**
```
Tip: A
Ime: @
Vrednost: 185.199.108.153 (i ostale GitHub IP adrese)
```

**Za subdomen (www.primer.com):**
```
Tip: CNAME
Ime: www
Vrednost: username.github.io
```

## Testiranje

### Lokalno Testiranje
1. Otvorite `index.html` u browseru
2. Testirajte sve linkove i dugmad
3. Proverite responsive dizajn (promenite veličinu prozora)
4. Testirajte na mobilnom uređaju

### Čeklista
- [ ] Sve slike se učitavaju pravilno
- [ ] Linkovi rade kako treba
- [ ] Funkcija kopiranja IP-a radi
- [ ] Discord widget se prikazuje
- [ ] Mobilni meni funkcioniše
- [ ] Smooth scrolling radi
- [ ] Responsive dizajn se prilagođava
- [ ] Nema grešaka u konzoli

## Često Postavljana Pitanja

### Kako da promenim boje sajta?
Editujte `media/style.css` fajl i promenite vrednosti boja.

### Kako da dodam više članova tima?
Kopirajte postojeći HTML div za člana tima i prilagodite informacije.

### Kako da promenim font?
Promenite link za font u `index.html` i ažurirajte CSS da koristi novi font.

### Kako da optimizujem slike?
Koristite alate kao što je TinyPNG da kompresujete slike pre upload-a.

## Dodatni Resursi

### Alati
- [TinyPNG](https://tinypng.com/) - Kompresija slika
- [Google Fonts](https://fonts.google.com/) - Biblioteka fontova
- [Font Awesome](https://fontawesome.com/) - Biblioteka ikonica

### Inspiracija
- [Minecraft Wiki](https://minecraft.wiki/)
- Drugi Minecraft server web sajtovi
- Gaming zajednice

## Kontakt

Za pomoć ili pitanja, pridružite se Discord serveru ili otvorite issue na GitHub-u.

---

## Napredne Teme

Za naprednije teme kao što su:
- Deployment na različite platforme
- Performance optimizacija
- SEO poboljšanja
- Analytics integracija
- Continuous deployment

Pogledajte detaljnu dokumentaciju na engleskom jeziku u docs folderu.
