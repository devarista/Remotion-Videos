import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadJetBrainsMono} from '@remotion/google-fonts/JetBrainsMono';

/** Headings, display text and captions use regular Inter (not Inter Tight), bold 700. */
export const headingFontFamily = loadInter('normal', {
  weights: ['400', '600', '700', '800', '900'],
}).fontFamily;

export const monoFontFamily = loadJetBrainsMono('normal', {
  weights: ['400', '600', '700'],
}).fontFamily;
