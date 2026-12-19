import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'redis-postgres-bodyguard-2026-12-20',
  compositionId: 'redis-postgres-bodyguard-2026-12-20',
  thumbnailId: 'redis-postgres-bodyguard-2026-12-20-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
