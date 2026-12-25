import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'weavon-rust-pandoc-replacement-2026-12-27',
  compositionId: 'weavon-rust-pandoc-replacement-2026-12-27',
  thumbnailId: 'weavon-rust-pandoc-replacement-2026-12-27-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  fps: timeline.fps,
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
