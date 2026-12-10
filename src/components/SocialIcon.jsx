const paths = {
  instagram: (
    <>
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: (
    <path d="M14.6 8.4h2.2V5.3h-2.5c-2.5 0-4 1.6-4 4.1v2H8.1v3.1h2.2V21h3.3v-6.5h2.6l.5-3.1h-3.1V9.7c0-.9.4-1.3 1-1.3Z" />
  ),
  youtube: (
    <>
      <rect x="2.6" y="5.6" width="18.8" height="12.8" rx="3.4" />
      <path d="m10.4 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" stroke="none" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="2.4" />
      <path d="M7.2 10.2v7.1M7.2 7.4v.1M11 17.3v-7.1M11 13.1c0-1.8 1-2.9 2.6-2.9 1.5 0 2.4 1 2.4 2.8v4.3" />
    </>
  ),
};

export default function SocialIcon({ name, size = 18 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name] ?? paths.instagram}
    </svg>
  );
}
