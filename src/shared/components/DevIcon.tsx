import type {CSSProperties, FC} from 'react';
import {Img} from 'remotion';
import {RustCrab} from './RustCrab';
import {
  brand_c,
  brand_linux,
  brand_python,
  brand_java,
  brand_cplusplus,
  brand_csharp,
  brand_javascript,
  brand_typescript,
  brand_go,
  brand_php,
  brand_ruby,
  brand_swift,
  brand_kotlin,
  brand_docker,
  brand_emacs,
  brand_kubernetes,
  brand_postgresql,
  brand_redis,
  brand_mongodb,
  brand_mysql,
  brand_sqlite,
  brand_react,
  brand_angular,
  brand_vuejs,
  brand_nodejs,
  brand_nextjs,
  brand_aws,
  brand_nvidia,
  brand_amd,
  brand_tensorflow,
  brand_pytorch,
  brand_git,
  brand_github,
  brand_gitlab,
  brand_android,
  brand_apple,
  brand_chrome,
  brand_firefox,
  brand_safari,
  brand_google,
  brand_microsoft,
  brand_openai,
  brand_anthropic,
  brand_meta,
  brand_windows,
  brand_ubuntu,
  brand_debian,
  brand_nginx,
  brand_huggingface,
  brand_intellij,
} from './brand';

/**
 * Registry of illustration marks (House Style v3.13): any brand, programming
 * language, framework, database, cloud, OS, GPU/vendor, or tool named in the
 * narration gets its mark in the illustration — never in the captions.
 * Marks are self-hosted SVGs in `./brand/<slug>.svg` (Devicons CDN copies,
 * MIT icon set; see `./brand/README.md`) so renders never fetch remote assets.
 * Rust always uses the hand-built Ferris crab, never the gear-R Devicon.
 */
export type DevIconName =
  | 'c'
  | 'rust'
  | 'linux'
  | 'python'
  | 'java'
  | 'cplusplus'
  | 'csharp'
  | 'javascript'
  | 'typescript'
  | 'go'
  | 'php'
  | 'ruby'
  | 'swift'
  | 'kotlin'
  | 'docker'
  | 'emacs'
  | 'kubernetes'
  | 'postgresql'
  | 'redis'
  | 'mongodb'
  | 'mysql'
  | 'sqlite'
  | 'react'
  | 'angular'
  | 'vuejs'
  | 'nodejs'
  | 'nextjs'
  | 'aws'
  | 'nvidia'
  | 'amd'
  | 'tensorflow'
  | 'pytorch'
  | 'git'
  | 'github'
  | 'gitlab'
  | 'android'
  | 'apple'
  | 'chrome'
  | 'firefox'
  | 'safari'
  | 'google'
  | 'microsoft'
  | 'openai'
  | 'anthropic'
  | 'meta'
  | 'windows'
  | 'ubuntu'
  | 'debian'
  | 'nginx'
  | 'huggingface'
  | 'intellij';

const TINTS: Record<DevIconName, string> = {
  c: '#E7F0FB',
  rust: '#FFE8DC', // warm peach behind Ferris the crab
  linux: '#FFF3D6',
  python: '#FFF8E1',
  java: '#EAF3FA',
  cplusplus: '#E3EEF9',
  csharp: '#F3E8F5',
  javascript: '#FFF9DB',
  typescript: '#E7F0FC',
  go: '#E0F7FA',
  php: '#ECEFFA',
  ruby: '#FDECEA',
  swift: '#FDEEE6',
  kotlin: '#EDE9FA',
  docker: '#E8F4FE',
  emacs: '#EFE7FA',
  kubernetes: '#E8EEFD',
  postgresql: '#E7EEF6',
  redis: '#FDECEA',
  mongodb: '#E6F7EE',
  mysql: '#E5F2F7',
  sqlite: '#E4F1FB',
  react: '#E0F7FF',
  angular: '#FDECEA',
  vuejs: '#E6F7EE',
  nodejs: '#E8F6EC',
  nextjs: '#F1F1F3',
  aws: '#FFF3E0',
  nvidia: '#EEF4D9',
  amd: '#F1F1F3',
  tensorflow: '#FEF3E7',
  pytorch: '#FDEEE9',
  git: '#FDECE8',
  github: '#EEF0F3',
  gitlab: '#FBEDE7',
  android: '#E8F5E9',
  apple: '#F1F1F3',
  chrome: '#EEF3FE',
  firefox: '#FFF1E5',
  safari: '#EAF4FE',
  google: '#FEF3E8',
  microsoft: '#ECEFF4',
  openai: '#E9E9EB',
  anthropic: '#FAEEE8',
  meta: '#E7EFFE',
  windows: '#E6F4FD',
  ubuntu: '#FBEDE6',
  debian: '#FAE8EE',
  nginx: '#E4F5E9',
  huggingface: '#FEF5D8',
  intellij: '#E9EAFB',
};

// Pale marks wash out on a light tint; deepen so they read at thumbnail size.
const FILTERS: Partial<Record<DevIconName, string>> = {
  c: 'brightness(0.8) contrast(1.6) saturate(1.9)',
  linux: 'brightness(0.9) contrast(1.25)',
};

/** SVG source text per mark (inlined in ./brand/index.ts); data-URI encoded for <Img>. */
const SVG_TEXT: Record<Exclude<DevIconName, 'rust'>, string> = {
  c: brand_c,
  linux: brand_linux,
  python: brand_python,
  java: brand_java,
  cplusplus: brand_cplusplus,
  csharp: brand_csharp,
  javascript: brand_javascript,
  typescript: brand_typescript,
  go: brand_go,
  php: brand_php,
  ruby: brand_ruby,
  swift: brand_swift,
  kotlin: brand_kotlin,
  docker: brand_docker,
  emacs: brand_emacs,
  kubernetes: brand_kubernetes,
  postgresql: brand_postgresql,
  redis: brand_redis,
  mongodb: brand_mongodb,
  mysql: brand_mysql,
  sqlite: brand_sqlite,
  react: brand_react,
  angular: brand_angular,
  vuejs: brand_vuejs,
  nodejs: brand_nodejs,
  nextjs: brand_nextjs,
  aws: brand_aws,
  nvidia: brand_nvidia,
  amd: brand_amd,
  tensorflow: brand_tensorflow,
  pytorch: brand_pytorch,
  git: brand_git,
  github: brand_github,
  gitlab: brand_gitlab,
  android: brand_android,
  apple: brand_apple,
  chrome: brand_chrome,
  firefox: brand_firefox,
  safari: brand_safari,
  google: brand_google,
  microsoft: brand_microsoft,
  openai: brand_openai,
  anthropic: brand_anthropic,
  meta: brand_meta,
  windows: brand_windows,
  ubuntu: brand_ubuntu,
  debian: brand_debian,
  nginx: brand_nginx,
  huggingface: brand_huggingface,
  intellij: brand_intellij,
};

const markUri = (name: Exclude<DevIconName, 'rust'>): string =>
  `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(SVG_TEXT[name])))}`;

interface DevIconProps {
  name: DevIconName;
  /** Badge box size in px. Spec default: 64x64, borderRadius 12, padding 10. */
  size?: number;
  opacity?: number;
  style?: CSSProperties;
}

/**
 * Brand/language mark inside a normalized rounded tinted square badge.
 * Rust uses our hand-built Ferris crab vector; everything else uses the
 * self-hosted Devicon SVG in `./brand/`. Illustration only — captions keep
 * the spoken words (House Style v3.13).
 */
export const DevIcon: FC<DevIconProps> = ({
  name,
  size = 64,
  opacity = 1,
  style,
}) => {
  const padding = (size * 10) / 64;
  const inner = size - padding * 2;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: (size * 12) / 64,
        backgroundColor: TINTS[name],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding,
        boxSizing: 'border-box',
        opacity,
        flexShrink: 0,
        ...style,
      }}
    >
      {name === 'rust' ? (
        <RustCrab size={inner} />
      ) : (
        <Img
          src={markUri(name)}
          style={{
            width: inner,
            height: inner,
            objectFit: 'contain',
            filter: FILTERS[name],
          }}
        />
      )}
    </div>
  );
};
