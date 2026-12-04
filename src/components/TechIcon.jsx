const ICON_MAP = {
  'node.js': '/icons/nodejs.svg',
  react: '/icons/react.svg',
  'react 19': '/icons/react.svg',
  typescript: '/icons/typescript.svg',
  postgresql: '/icons/postgres.svg',
  docker: '/icons/docker.svg',
  git: '/icons/git.svg',
  github: '/icons/github.svg',
  linkedin: '/icons/linkedin.svg',
};

export function getTechIconSrc(label) {
  if (!label) return null;
  return ICON_MAP[label.toLowerCase().trim()] ?? null;
}

export default function TechIcon({ name, size = 14 }) {
  const src = getTechIconSrc(name);
  if (!src) return null;
  return (
    <img
      className="yg-tech-svg-icon"
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      aria-hidden="true"
    />
  );
}
