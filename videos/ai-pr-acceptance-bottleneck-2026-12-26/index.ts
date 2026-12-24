import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'ai-pr-acceptance-bottleneck-2026-12-26',
  compositionId: 'ai-pr-acceptance-bottleneck-2026-12-26',
  thumbnailId: 'ai-pr-acceptance-bottleneck-2026-12-26-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  fps: timeline.fps,
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
