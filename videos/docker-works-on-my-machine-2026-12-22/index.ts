import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'docker-works-on-my-machine-2026-12-22',
  compositionId: 'docker-works-on-my-machine-2026-12-22',
  thumbnailId: 'docker-works-on-my-machine-2026-12-22-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
