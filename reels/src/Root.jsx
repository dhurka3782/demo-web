import React from 'react';
import { Composition, Still } from 'remotion';
import { Reel, FPS, TOTAL_FRAMES } from './Reel.jsx';
import { Slide } from './Slide.jsx';
import { LaptopReel, LAPTOP_FRAMES } from './LaptopReel.jsx';
import { PhoneUI, UI_W, UI_H } from './PhoneUI.jsx';
import { ProductReel } from './ProductReel.jsx';
import { PRODUCTS, PFPS, reelFrames } from './products.js';
import { CONCEPTS, conceptFrames } from './concepts.js';

const demo = {
  site: 'spicefire',
  name: 'Spice & Fire',
  kind: 'Restaurant',
  accent: '#ff4a1c',
  hookEn: 'This website might make you crave Biryani',
  hookTa: 'இந்த website பார்த்தா பிரியாணி சாப்பிடணும்னு தோணும்',
  trimStart: 1.6,
};

export const Root = () => (
  <>
    <Composition id="Reel" component={Reel} width={1080} height={1920} fps={FPS} durationInFrames={TOTAL_FRAMES} defaultProps={demo} />
    <Composition id="LaptopReel" component={LaptopReel} width={1080} height={1920} fps={FPS} durationInFrames={LAPTOP_FRAMES} defaultProps={demo} />
    {Object.entries(PRODUCTS).map(([id, cfg]) => (
      <Composition key={id} id={`P-${id}`} component={ProductReel} width={1080} height={1920} fps={PFPS} durationInFrames={reelFrames(cfg)} defaultProps={{ cfg }} />
    ))}
    {Object.entries(CONCEPTS).map(([id, cfg]) => (
      <Composition key={id} id={`C-${id}`} component={ProductReel} width={1080} height={1920} fps={PFPS} durationInFrames={conceptFrames(cfg)} defaultProps={{ cfg }} />
    ))}
    <Still id="PhoneUI" component={PhoneUI} width={UI_W} height={UI_H} defaultProps={{ variant: 'qr-edit' }} />
    <Still id="Slide" component={Slide} width={1080} height={1350} defaultProps={{ variant: 'cover' }} />
  </>
);
