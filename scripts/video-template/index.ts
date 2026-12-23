import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: '__SLUG__',
  compositionId: '__SLUG__',
  thumbnailId: '__SLUG__-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  fps: timeline.fps,
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
