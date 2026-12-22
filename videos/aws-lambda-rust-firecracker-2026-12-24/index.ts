import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'aws-lambda-rust-firecracker-2026-12-24',
  compositionId: 'aws-lambda-rust-firecracker-2026-12-24',
  thumbnailId: 'aws-lambda-rust-firecracker-2026-12-24-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
