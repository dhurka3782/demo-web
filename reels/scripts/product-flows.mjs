// What to do on each live page while recording. a = helpers (tapText, tap, type, scroll, sleep).
export const FLOWS = {
  // ---------- Faviqo ----------
  'fav-home': { url: 'https://faviqo.mdxtora.com/', run: async (a) => {
    await a.sleep(1800);
    await a.tapText('Try it with a sample logo');
    await a.sleep(2200);
    await a.scroll(560, 2200); await a.sleep(800);
    await a.tapText('iPhone', 'button,[role=tab]'); await a.sleep(1300);
    await a.tapText('Android', 'button,[role=tab]'); await a.sleep(1300);
    await a.tapText('Browser', 'button,[role=tab]'); await a.sleep(1000);
    await a.scroll(0, 1800); await a.sleep(1500);
  } },
  'fav-og': { url: 'https://faviqo.mdxtora.com/og-image-generator', run: async (a) => {
    await a.sleep(1800);
    await a.scroll(560, 1500);
    await a.type('textarea', 'Our new website is live');
    await a.scroll(0, 1500); await a.sleep(1800);
    await a.scroll(560, 1200);
    await a.tapText('Editorial', 'button,label'); await a.sleep(500);
    await a.scroll(0, 1500); await a.sleep(1800);
  } },
  // ---------- QRinst ----------
  'qr-gen': { url: 'https://qrinst.mdxtora.com/', run: async (a) => {
    await a.sleep(1500);
    await a.scroll(360, 2000); await a.sleep(500);
    await a.scroll(900, 2500); await a.sleep(500);
    await a.type('input[type=url]', 'https://mycafe.lk/menu');
    await a.sleep(1500);
  } },
  'qr-types': { url: 'https://qrinst.mdxtora.com/', run: async (a) => {
    await a.sleep(1200);
    await a.tapText('Wi-Fi'); await a.sleep(1500);
    await a.tapText('WhatsApp'); await a.sleep(1500);
    await a.sleep(800);
  } },
  'qr-vs': { url: 'https://qrinst.mdxtora.com/', run: async (a) => {
    await a.sleep(800);
    await a.scroll('#how', 3500); await a.sleep(1500);
    await a.scroll(9000, 3500); await a.sleep(800);
  } },
  'qr-dynamic': { url: 'https://qrinst.mdxtora.com/', run: async (a) => {
    await a.sleep(1200);
    await a.tapText('Restaurant Menu'); await a.sleep(2500);
    await a.scroll(700, 2500); await a.sleep(1500);
  } },
  'qr-checker': { url: 'https://qrinst.mdxtora.com/tools/qr-checker', run: async (a) => {
    await a.sleep(1500); await a.scroll(500, 3000); await a.sleep(1500); await a.scroll(1400, 3000); await a.sleep(800);
  } },
  // ---------- Wayvert ----------
  'wv-home': { url: 'https://wayvert.mdxtora.com/', run: async (a) => {
    await a.sleep(1500);
    await a.scroll(560, 2200);
    await a.tapText('Dubai'); await a.sleep(600);
    await a.tapText('14 days'); await a.sleep(1200);
    await a.scroll(1000, 2500); await a.sleep(1500);
  } },
  'wv-currency': { url: 'https://wayvert.mdxtora.com/currency', run: async (a) => {
    await a.sleep(2000);
    await a.type('input[inputmode=decimal], input[placeholder="0.00"]', '50000');
    await a.sleep(1500);
    await a.scroll(400, 2500); await a.sleep(1500);
  } },
  'wv-budget': { url: 'https://wayvert.mdxtora.com/budget', run: async (a) => {
    await a.sleep(1500);
    await a.type('input[placeholder^="Search any city"]', 'Dubai');
    await a.sleep(1200);
    await a.tapText('Dubai', 'li,[role=option],button');
    await a.sleep(800);
    await a.tapText('Estimate my budget', 'button');
    await a.sleep(6500);
    await a.scroll(500, 2500); await a.sleep(1500);
    await a.scroll(1100, 3000); await a.sleep(1200);
  } },
  'wv-visa': { url: 'https://wayvert.mdxtora.com/visa', run: async (a) => {
    await a.sleep(1500);
    await a.type('input[placeholder^="Search your passport"]', 'Sri Lanka');
    await a.sleep(800);
    await a.tapText('Sri Lanka passport', 'a,button,li,div');
    await a.sleep(2500);
    await a.scroll(700, 3000); await a.sleep(1200);
    await a.scroll(1600, 3500); await a.sleep(1000);
  } },
  'wv-packing': { url: 'https://wayvert.mdxtora.com/packing', run: async (a) => {
    await a.sleep(1500); await a.scroll(500, 3000); await a.sleep(1000); await a.scroll(1400, 3000); await a.sleep(800);
  } },
  'wv-time': { url: 'https://wayvert.mdxtora.com/time', run: async (a) => {
    await a.sleep(1500); await a.scroll(600, 3000); await a.sleep(1000); await a.scroll(1500, 3000); await a.sleep(800);
  } },
};
