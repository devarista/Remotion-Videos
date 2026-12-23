import type {VideoDefinition} from '../../src/shared/video';
import timeline from './src/timeline.json';
import {Video} from './src/Video';
import {Thumbnail} from './src/Thumbnail';

export const video: VideoDefinition = {
  slug: 'romacs-emacs-in-rust-2026-12-25',
  compositionId: 'romacs-emacs-in-rust-2026-12-25',
  thumbnailId: 'romacs-emacs-in-rust-2026-12-25-thumbnail',
  durationInFrames: Math.max(1, timeline.totalFrames),
  fps: timeline.fps,
  component: Video,
  thumbnail: Thumbnail,
};

export default video;
