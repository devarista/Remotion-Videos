import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'rust-android-memory-bugs-2026-12-22',
  compositionId: 'rust-android-memory-bugs-2026-12-22',
  thumbnailId: 'rust-android-memory-bugs-2026-12-22-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
