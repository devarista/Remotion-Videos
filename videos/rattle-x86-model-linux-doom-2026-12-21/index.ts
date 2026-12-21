import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'rattle-x86-model-linux-doom-2026-12-21',
  compositionId: 'rattle-x86-model-linux-doom-2026-12-21',
  thumbnailId: 'rattle-x86-model-linux-doom-2026-12-21-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
