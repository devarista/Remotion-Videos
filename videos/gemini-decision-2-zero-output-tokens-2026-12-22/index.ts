import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'gemini-decision-2-zero-output-tokens-2026-12-22',
  compositionId: 'gemini-decision-2-zero-output-tokens-2026-12-22',
  thumbnailId: 'gemini-decision-2-zero-output-tokens-2026-12-22-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
