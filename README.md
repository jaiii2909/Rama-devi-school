# Rama Devi English Medium School — Website Package
## Est. 01 April 2001 | Pre-Primary to Class VIII

---

## Files Included

| File        | Purpose                              |
|-------------|--------------------------------------|
| index.html  | Main website page (all sections)     |
| style.css   | All styling and responsive design    |
| script.js   | Interactivity, animations, form      |
| README.md   | This instructions file               |

---

## How to Use

1. **Open locally**: Simply double-click `index.html` in any browser.
2. **Host online**: Upload all 3 files (index.html, style.css, script.js) to any web hosting service (e.g., Hostinger, GoDaddy, Bluehost, or free hosting like Netlify).

---

## What to Customize (Replace Placeholder Text)

Search for and replace the following in `index.html`:

| Placeholder              | Replace With                            |
|--------------------------|-----------------------------------------|
| `+91-XXXXXXXXXX`         | Actual school phone number              |
| `Ramadevi.e.m.school.mirzapur@gmail.com`| Actual school email address             |
| `[Your Full Address]`    | Complete school address                 |
| `Uttar Pradesh`          | Exact district/city if different        |
| `Principal`              | Principal's actual name                 |
| `M.A., B.Ed.`            | Principal's actual qualifications       |
| `1200+`                  | Actual student count                    |
| `60+`                    | Actual faculty count                    |

---

## Gallery — Adding Real Photos

Replace the emoji placeholder boxes in the Gallery section with real photos:

```html
<!-- Replace this: -->
<div class="gal-item g1"><span>&#127979;</span><div class="gal-caption">School Building</div></div>

<!-- With this: -->
<div class="gal-item" style="background: none; padding: 0;">
  <img src="images/school-building.jpg" alt="School Building" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">
  <div class="gal-caption">School Building</div>
</div>
```

Place your photos in an `images/` folder next to `index.html`.

---

## Google Maps Integration

Find this section in `index.html`:
```html
<div class="map-placeholder">
  <span>&#128205; Map Location</span>
  <p>Embed Google Maps here</p>
</div>
```

Replace it with your Google Maps embed code:
1. Go to Google Maps → Search your school address
2. Click Share → Embed a map → Copy HTML
3. Paste the `<iframe>` code in place of the map-placeholder div

---

## Logo

To add a real school logo:
- Replace the `.logo-circle` div in `index.html` with:
```html
<img src="images/logo.png" alt="School Logo" style="width:76px;height:76px;border-radius:50%;">
```

---

## Domain & Hosting (Recommended)

- **Domain**: Register `ramadeviems.edu.in` or `.com` via GoDaddy / BigRock
- **Hosting**: Hostinger Basic (~₹99/month) or Netlify (Free tier)
- **Google Workspace**: For official email like `principal@ramadeviems.edu.in`

---

## Contact Form Backend

The form currently shows a success message on submit.  
To make it actually send emails, integrate with:
- **Formspree** (free): Add `action="https://formspree.io/f/YOUR_ID"` to the `<form>` tag
- **EmailJS**: Free email sending via JavaScript
- **PHP backend**: If your hosting supports PHP

---

## Browser Support

Works in all modern browsers:
- Chrome, Firefox, Edge, Safari, Opera
- Mobile responsive (phones and tablets)

---

*Website designed for Rama Devi English Medium School. Est. 01 April 2001.*
