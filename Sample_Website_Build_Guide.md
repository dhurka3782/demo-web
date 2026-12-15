# Shop Sample Website – எப்படி இருக்க வேண்டும், எப்படி உருவாக்குவது

Valaichchenai / Oddamavadi / Meeravodai shops-க்கான **sample (demo) website** guide.
Stack: React + TypeScript (Vite), hand-written CSS. Target: ஒரு கடைக்கு 20–30 நிமிடத்தில் personalised sample.

---

## 1. Sample website-ன் நோக்கம்

Sample என்பது முழு website அல்ல. அதன் ஒரே வேலை:

> கடை உரிமையாளர் WhatsApp-ல் link-ஐத் திறந்து 10 விநாடியில் "இது என் கடைக்கான website" என்று உணர வேண்டும்.

அதற்கு தேவையானவை:

1. **கடையின் உண்மையான பெயர்**, area, phone, location (listing-ல் இருந்து).
2. **Mobile-ல் அழகாக** தெரிய வேண்டும் (உரிமையாளர் phone-ல் தான் பார்ப்பார்).
3. **WhatsApp button** வேலை செய்ய வேண்டும் (இதுதான் அவர்களுக்கு மிகப் பெரிய பயன்).
4. **"Sample design" என்று தெளிவாகக் குறிப்பிட வேண்டும்** (போலியாக live website போலக் காட்டக் கூடாது).
5. வேகமாகத் திறக்க வேண்டும் (Sri Lanka mobile data).

Sample-ல் தேவையில்லாதவை: login, cart, payment, admin panel, 3D / heavy animation. இவை உன் portfolio-க்கு நல்லது; கடைக்கு sample-க்கு தேவையில்லை.

---

## 2. எத்தனை template?

எல்லா கடைக்கும் தனி code எழுத வேண்டாம். **4 templates + 1 config file per shop**.

| Template | யாருக்கு | Shops (Tier 1) |
| --- | --- | --- |
| `clothing` | Clothing | ZIDAN, Zahara's, Bettaro, Ansel Foodwere |
| `hardware` | Hardware, tiles, paints | A.N.S Hardware, Amsar Hardware (பின்னர் Araaf, Causeway) |
| `electronics` | Electronics, mobile | AFSHAN Electronic, Dream World |
| `jewellery` | Jewellery | Aneeka, Jamaica Gold House (பின்னர் Sameera, Sheika, Ashka) |

ஒரு கடையின் sample = `src/shops/zidan.ts` போன்ற ஒரு config file. Template code அப்படியே இருக்கும்; பெயர், நிறம், products, phone மட்டும் மாறும்.

---

## 3. ஒவ்வொரு template-ம் எப்படி இருக்க வேண்டும்

எல்லா template-உம் **single page, mobile-first** (390px width-ல் முதலில் design செய்).

### 3.1 பொதுவான sections (எல்லா template-க்கும்)

| # | Section | உள்ளடக்கம் |
| --- | --- | --- |
| 0 | Sample banner | மேலே சிறிய strip: "Sample design prepared for {shop name}. Not a live website." |
| 1 | Header | Shop name (text logo), WhatsApp icon button |
| 2 | Hero | Shop name, ஒரு வரி tagline, `WhatsApp-ல் தொடர்பு கொள்ள` button, `Call` button |
| 3 | Categories | 4–6 category cards |
| 4 | Featured products | 6 product cards (image, name, "WhatsApp-ல் கேள்") |
| 5 | Why choose us | 3 புள்ளிகள் (உண்மையான தகவல் மட்டும்; கீழே விதிகள் பார்) |
| 6 | Location & hours | Google Maps link, address, நேரம் |
| 7 | Footer | Phone, area, "Website by Dhurka" |
| 8 | Floating WhatsApp button | கீழ் வலது மூலையில் எப்போதும் தெரியும் |

### 3.2 Template-வாரியாக வேறுபாடு

**Clothing**
- Hero: பெரிய collection image + "New Collections".
- Categories: Men / Women / Kids / Footwear (கடையில் உள்ளதை மட்டும்).
- Product card: image, name, "Sizes: S M L XL" (sample text), `Order on WhatsApp`.
- Extra: Size guide chip, "New arrivals" strip.

**Hardware (tiles, paints உட்பட)**
- Hero: "Quality building materials" போன்ற வரி + `Request Quotation` button.
- Categories: Timber, Tools, Plumbing, Electrical, Paints, Tiles (கடைக்கு ஏற்றபடி).
- Product card: name, brand chip, `Ask for price`. Price காட்ட வேண்டாம்.
- Extra: **Quotation form** (name, phone, items list). Sample-ல் submit செய்தால் WhatsApp message-ஆக மாறினால் போதும் (backend வேண்டாம்).

**Electronics / Mobile**
- Hero: "Latest offers" + ஒரு featured product.
- Product card: name, 3 key specs, "Warranty available" (கடை உறுதி செய்தால் மட்டும்), `Enquire on WhatsApp`.
- Extra: Brands row, Offers strip.

**Jewellery**
- Hero: அமைதியான, premium look (அடர் நிறம் + gold accent), பெரிய image.
- Categories: Rings, Necklaces, Bangles, Earrings, Bridal.
- Gallery grid (image மட்டும், price இல்லை).
- Extra: `Book a visit / Enquire` button. Live stock அல்லது தங்க விலை காட்ட வேண்டாம்.

### 3.3 Visual விதிகள்

- ஒரு template-க்கு **1 primary + 1 accent நிறம்** மட்டும். CSS variables-ஆக வை.
- Fonts: அதிகபட்சம் 2 (Tamil-க்கு `Noto Sans Tamil`, English-க்கு `Inter` அல்லது system font).
- Body text குறைந்தது 16px. Buttons உயரம் குறைந்தது 44px.
- Text-க்கும் background-க்கும் நல்ல contrast (WCAG AA, 4.5:1).
- ஒரு viewport-ல் ஒரு முக்கிய செய்தி மட்டும்.

---

## 4. Content விதிகள் (மிக முக்கியம்)

| செய்ய வேண்டியது | செய்யக் கூடாதது |
| --- | --- |
| Directory-ல் உள்ள பெயர், phone, area, நேரம் பயன்படுத்து | Directory-ல் இல்லாத நேரம் / address-ஐ ஊகித்து எழுதாதே. தெரியாவிட்டால் "Opening hours – confirm" வை |
| Products-ஐ "Sample product" என்று குறிப்பிடு அல்லது உரிமையாளரின் photos கேள் | கடையின் Facebook / Google Maps photos-ஐ அனுமதி இல்லாமல் copy செய்யாதே |
| Free-license images (Unsplash, Pexels) அல்லது நீயே எடுத்த / உருவாக்கிய images | Brand logos (Samsung, Nippon Paint போன்றவை), வேறு கடை images பயன்படுத்தாதே |
| "Why choose us"-ல் பொதுவான உண்மைகள் (WhatsApp enquiry, location, mobile-friendly) | போலி reviews, போலி "10 years experience", "best price", "official dealer" எழுதாதே |
| Sample-ஐ `noindex` ஆக வை | Google-ல் index ஆகி கடையின் பெயரில் போலி site தோன்ற விடாதே |

---

## 5. Technical setup

### 5.1 Project உருவாக்கம்

```bash
npm create vite@latest shop-demos -- --template react-ts
cd shop-demos
npm install
npm run dev
```

UI library (MUI, Chakra போன்றவை) வேண்டாம். CSS-ஐ நீயே எழுது: குறைந்த bundle size, உன் control.

### 5.2 Folder structure

```
shop-demos/
├─ public/
│  └─ images/                # compressed webp images
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx                # slug படித்து template தேர்வு
│  ├─ types.ts               # Shop type
│  ├─ lib/
│  │  └─ whatsapp.ts         # wa.me link helper
│  ├─ shops/
│  │  ├─ index.ts            # எல்லா shops-ம் ஒரு map-ல்
│  │  ├─ zidan.ts
│  │  ├─ zahara.ts
│  │  └─ ...
│  ├─ templates/
│  │  ├─ ClothingTemplate.tsx
│  │  ├─ HardwareTemplate.tsx
│  │  ├─ ElectronicsTemplate.tsx
│  │  └─ JewelleryTemplate.tsx
│  ├─ components/
│  │  ├─ SampleBanner.tsx
│  │  ├─ Header.tsx
│  │  ├─ Hero.tsx
│  │  ├─ CategoryGrid.tsx
│  │  ├─ ProductGrid.tsx
│  │  ├─ WhyUs.tsx
│  │  ├─ LocationBlock.tsx
│  │  ├─ Footer.tsx
│  │  └─ FloatingWhatsApp.tsx
│  └─ styles/
│     ├─ base.css            # reset, typography, CSS variables
│     └─ components.css
├─ index.html
└─ vercel.json
```

### 5.3 Shop type

```ts
// src/types.ts
export type TemplateKind = 'clothing' | 'hardware' | 'electronics' | 'jewellery';

export interface Product {
  name: string;
  note?: string;        // "Sizes: S M L" அல்லது spec
  image: string;        // /images/clothing-1.webp
}

export interface Shop {
  slug: string;         // URL-ல் வரும் பெயர்: "zidan"
  name: string;         // "ZIDAN Outlet Store"
  template: TemplateKind;
  lang: 'ta' | 'en';
  tagline: string;
  area: string;         // "Oddamavadi, Valaichchenai"
  phone: string;        // "+94 77 712 1214"
  whatsapp: string;     // "94777121214" (எண்கள் மட்டும்)
  hours?: string;       // தெரிந்தால் மட்டும்
  mapQuery: string;     // "ZIDAN Outlet Store, Oddamavadi, Sri Lanka"
  theme: { primary: string; accent: string; bg: string; text: string };
  categories: string[];
  products: Product[];
}
```

### 5.3.1 Phone → WhatsApp number மாற்றம்

Directory-ல் `+94 77 712 1214` என்று இருக்கும். wa.me-க்கு `94777121214` வேண்டும் (சிறு `+`, இடைவெளி இல்லாமல்).

```ts
// src/lib/whatsapp.ts
export const toWaNumber = (phone: string) => phone.replace(/\D/g, '');

export const waLink = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
```

கவனம்: `+94 65 365 5257` (Ashka) போன்றவை landline ஆக இருக்கலாம். Landline-ல் WhatsApp இருக்காது. அந்த shop-க்கு sample-ல் `Call` button மட்டும் வை.

### 5.4 ஒரு கடையின் config (உதாரணம்)

```ts
// src/shops/zidan.ts
import type { Shop } from '../types';

export const zidan: Shop = {
  slug: 'zidan',
  name: 'ZIDAN Outlet Store',
  template: 'clothing',
  lang: 'en',
  tagline: 'Latest collections for the whole family',
  area: 'Oddamavadi, Valaichchenai',
  phone: '+94 77 712 1214',
  whatsapp: '94777121214',
  mapQuery: 'ZIDAN Outlet Store, Oddamavadi, Sri Lanka',
  theme: { primary: '#1f3a5f', accent: '#e07a1f', bg: '#ffffff', text: '#1b1b1b' },
  categories: ['Men', 'Women', 'Kids', 'Accessories'],
  products: [
    { name: 'Sample product 1', note: 'Sizes: S M L XL', image: '/images/clothing-1.webp' },
    // ... மொத்தம் 6
  ],
};
```

### 5.5 Slug படித்து template காட்டுதல் (router library இல்லாமல்)

```tsx
// src/App.tsx
import { shops } from './shops';
import { ClothingTemplate } from './templates/ClothingTemplate';
import { HardwareTemplate } from './templates/HardwareTemplate';
import { ElectronicsTemplate } from './templates/ElectronicsTemplate';
import { JewelleryTemplate } from './templates/JewelleryTemplate';

const templates = {
  clothing: ClothingTemplate,
  hardware: HardwareTemplate,
  electronics: ElectronicsTemplate,
  jewellery: JewelleryTemplate,
} as const;

export default function App() {
  const slug = window.location.pathname.split('/').filter(Boolean)[0] ?? '';
  const shop = shops[slug];

  if (!shop) return <p style={{ padding: 24 }}>Sample not found.</p>;

  const Template = templates[shop.template];
  return <Template shop={shop} />;
}
```

URL: `https://<demo-domain>/zidan`, `https://<demo-domain>/zahara` …

### 5.6 Theme CSS variables

```tsx
// Template-ன் root element
<div className="shop" style={{
  '--primary': shop.theme.primary,
  '--accent': shop.theme.accent,
  '--bg': shop.theme.bg,
  '--text': shop.theme.text,
} as React.CSSProperties}>
```

```css
/* src/styles/base.css */
:root { --radius: 12px; --gap: 16px; }
body { margin: 0; font-family: 'Inter', 'Noto Sans Tamil', system-ui, sans-serif; line-height: 1.5; }
.shop { background: var(--bg); color: var(--text); min-height: 100vh; }
.btn { min-height: 44px; padding: 0 20px; border-radius: var(--radius); border: 0; font-weight: 600; cursor: pointer; }
.btn-primary { background: var(--primary); color: #fff; }
.btn-accent { background: var(--accent); color: #fff; }
.grid-products { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--gap); }
@media (min-width: 768px) { .grid-products { grid-template-columns: repeat(3, 1fr); } }
```

### 5.7 WhatsApp floating button

```tsx
// src/components/FloatingWhatsApp.tsx
import { waLink } from '../lib/whatsapp';

export function FloatingWhatsApp({ number, shopName }: { number: string; shopName: string }) {
  const href = waLink(number, `Hello ${shopName}, I saw your website and have an enquiry.`);
  return (
    <a className="fab" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      WhatsApp
    </a>
  );
}
```

```css
.fab { position: fixed; right: 16px; bottom: 16px; min-height: 48px; padding: 0 20px;
  display: inline-flex; align-items: center; border-radius: 999px;
  background: #1fa855; color: #fff; font-weight: 700; text-decoration: none;
  box-shadow: 0 6px 18px rgba(0,0,0,.25); z-index: 50; }
```

### 5.7.1 Product card (WhatsApp prefilled)

ஒவ்வொரு product-க்கும் `Ask on WhatsApp` button, அந்த product பெயருடன் message உருவாக்கும். உரிமையாளருக்கு இதுதான் "wow" moment.

```tsx
const message = `Hello ${shop.name}, I'm interested in "${product.name}". Is it available?`;
<a className="btn btn-accent" href={waLink(shop.whatsapp, message)} target="_blank" rel="noopener noreferrer">
  Ask on WhatsApp
</a>
```

### 5.8 Map link

Embed (iframe) வேண்டாம், ஏனெனில் அது மெதுவாக load ஆகும். Link போதும்:

```tsx
const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.mapQuery)}`;
```

### 5.9 Tamil / English

- Tamil பேசும் உரிமையாளருக்கு: `lang: 'ta'`, button text: `WhatsApp-ல் தொடர்பு கொள்ள`, `விலை கேட்க`.
- Text-ஐ components-ல் hard-code செய்யாமல், ஒரு சிறிய dictionary வை:

```ts
// src/lib/i18n.ts
export const t = {
  en: { contact: 'Chat on WhatsApp', ask: 'Ask on WhatsApp', quote: 'Request quotation' },
  ta: { contact: 'WhatsApp-ல் தொடர்பு கொள்ள', ask: 'WhatsApp-ல் கேட்க', quote: 'விலைப்புள்ளி கேட்க' },
} as const;
```

### 5.10 `index.html` – SEO / noindex

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<title>Sample design | Dhurka</title>
```

Sample-ஐ Google index செய்யக் கூடாது. கடை ஒப்புக்கொண்டு live ஆகும்போது மட்டும் `noindex`-ஐ நீக்கு.

---

## 6. Images

| விதி | விவரம் |
| --- | --- |
| Format | `.webp` |
| அளவு | ஒரு image 150 KB-க்குள் (hero 250 KB வரை) |
| Width | Product 600px, hero 1200px |
| `loading="lazy"` | Hero தவிர மற்ற எல்லாவற்றுக்கும் |
| `alt` text | எப்போதும் எழுது |
| Source | Unsplash / Pexels (license படித்து), உரிமையாளர் கொடுத்த photos, அல்லது simple gradient placeholders |

Image optimize command (ImageMagick இருந்தால்):

```bash
magick input.jpg -resize 600x -quality 75 output.webp
```

---

## 7. Deploy (இலவசம்)

1. GitHub repo-க்கு push.
2. Vercel அல்லது Cloudflare Pages-ல் import. Build: `npm run build`, output: `dist`.
3. SPA rewrite (இல்லையென்றால் `/zidan` 404 வரும்):

```json
// vercel.json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

4. ஒவ்வொரு commit-க்கும் preview URL கிடைக்கும். Custom subdomain வேண்டுமானால் உன் domain-ல் ஒன்று இணை.
5. Deploy ஆனதும் **உன் phone-ல்** `/zidan` திறந்து பார். WhatsApp button, Call button, map link மூன்றையும் tap செய்து சோதி.

---

## 8. Quality checklist (ஒவ்வொரு sample-க்கும்)

- [ ] Shop பெயர், phone, area சரியா? (directory-உடன் ஒப்பிடு)
- [ ] 390px width-ல் தெரிவு சரியா? Horizontal scroll இல்லையா?
- [ ] WhatsApp link சரியான எண்ணுக்குப் போகிறதா? (landline-ஆ என்று பார்)
- [ ] Sample banner தெரிகிறதா?
- [ ] போலி claims / reviews / prices / brand logos இல்லையா?
- [ ] Lighthouse mobile: Performance 90+, Accessibility 95+
- [ ] Contrast, button அளவு சரியா?
- [ ] `noindex` இருக்கிறதா?
- [ ] Tamil text உடைந்து தெரியவில்லையா? (font load ஆகிறதா)

---

## 9. கடைக்கு எப்படி அனுப்புவது

1. **முதல் WhatsApp message** (Excel-ல் உள்ளது): sample அனுப்பலாமா என்று மட்டும் கேள்.
2. அவர் "சரி" என்றால் மட்டும் **link + 1 mobile screenshot** அனுப்பு. இரண்டு மூன்று links அனுப்பாதே.
3. Link-உடன் ஒரு வரி: "இது உங்கள் கடைக்கான sample design. உங்கள் photos, products சேர்த்தால் இன்னும் உண்மையாகத் தெரியும்."
4. பதில் வந்தால் 3 கேள்விகள்: **(1)** இப்போது Facebook / WhatsApp-ல் orders வருகிறதா? **(2)** எந்த products-ஐ online-ல் காட்ட வேண்டும்? **(3)** இதுபோன்ற website-க்கு எவ்வளவு budget யோசிக்கிறீர்கள்?
5. **Website தேவை என்பது வேறு, பணம் கொடுக்கத் தயார் என்பது வேறு.** மூன்றாவது கேள்வி அதைச் சோதிக்கும். விலை பேசும் முன் sample பார்த்த பிறகு அவர் விருப்பத்தை உறுதி செய்.

Link அனுப்பும் முன் உன் `dhurka.dev` portfolio உண்மையில் திறக்கிறதா, நல்ல நிலையில் இருக்கிறதா என்று சோதி. Messages-ல் அந்த link உள்ளது.

---

## 10. நேரத் திட்டம்

| நாள் | வேலை |
| --- | --- |
| Day 1 | Project setup, shared components, `clothing` template, ZIDAN config |
| Day 2 | `hardware` + `electronics` templates, 2 configs |
| Day 3 | `jewellery` template, மீதமுள்ள Tier 1 configs, images optimize |
| Day 4 | Deploy, mobile test, Lighthouse, screenshots |
| பின்னர் | ஒவ்வொரு புதிய கடைக்கும்: config file + படங்கள் = 20–30 நிமிடம் |

---

## 11. இந்த project-க்கான Skills + MCP architecture

புதிய project தொடங்கும்போதே இவற்றை set செய்.

**Skills (Claude Code / project-level)**
- UI/UX design skill: layout, spacing, visual hierarchy, mobile-first விதிகள்
- React + TypeScript skill: component structure, strict types, no `any`
- Accessibility skill: contrast, focus order, aria labels, touch target
- Performance skill: image optimization, Lighthouse budget

**MCP servers**
- GitHub MCP: repo, branches, PR, preview deploy links
- shadcn MCP: component patterns பார்க்க reference-ஆக மட்டும். Code-ஐ copy செய்து நீயே எழுது, library default-ஆக இறக்காதே
- Browser / Playwright MCP: 390px screenshots எடுக்க, WhatsApp link சோதிக்க

**Project instruction file (`CLAUDE.md`)-ல் எழுத வேண்டியவை**
- Stack: Vite + React + TS, hand-written CSS, UI library இல்லை
- Content விதிகள்: போலி claims, brand logos, scraped images வேண்டாம்
- ஒவ்வொரு sample-ம் `noindex`, "Sample design" banner உடன்

---

## 12. அடுத்த படிகள்

1. Template `clothing` + ZIDAN config முதலில் முடி.
2. ZIDAN-க்கு முதலில் WhatsApp-ல் "sample அனுப்பலாமா?" என்று கேள், சம்மதம் வந்தால் அந்த sample-ஐ அனுப்பு. அவர் feedback வந்த பிறகு மற்ற templates-ஐத் தொடங்கலாம்.
3. Replies, interest-ஐ Excel `Leads` tab-ல் பதிவு செய்.
