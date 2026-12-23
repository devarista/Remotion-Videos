import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'claude-opus-vs-sonnet-cost-2026-12-25',
  compositionId: 'claude-opus-vs-sonnet-cost-2026-12-25',
  thumbnailId: 'claude-opus-vs-sonnet-cost-2026-12-25-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
