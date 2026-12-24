import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'linux-7-4-rust-binder-2026-12-26',
  compositionId: 'linux-7-4-rust-binder-2026-12-26',
  thumbnailId: 'linux-7-4-rust-binder-2026-12-26-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  fps: timeline.fps,
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
