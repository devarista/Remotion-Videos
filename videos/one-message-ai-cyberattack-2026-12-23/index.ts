import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'one-message-ai-cyberattack-2026-12-23',
  compositionId: 'one-message-ai-cyberattack-2026-12-23',
  thumbnailId: 'one-message-ai-cyberattack-2026-12-23-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
