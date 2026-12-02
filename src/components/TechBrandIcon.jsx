/**
 * Authentic inline vector brand icons for the My Tech Stack showcase.
 */
export default function TechBrandIcon({ id }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 16 16)" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M15.8 4.5C11.4 4.5 11.7 6.4 11.7 6.4V9.3H16V10.3H9.2C9.2 10.3 5.5 9.9 5.5 14.5C5.5 19.1 8.7 18.9 8.7 18.9H10.7V16.4C10.7 16.4 10.6 13.2 13.8 13.2H18.4C18.4 13.2 21 13.2 21 10.7V6.9C21 6.9 21.4 4.5 15.8 4.5ZM13.5 6.3C14 6.3 14.4 6.7 14.4 7.2C14.4 7.7 14 8.1 13.5 8.1C13 8.1 12.6 7.7 12.6 7.2C12.6 6.7 13 6.3 13.5 6.3Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path
            d="M16.2 27.5C20.6 27.5 20.3 25.6 20.3 25.6V22.7H16V21.7H22.8C22.8 21.7 26.5 22.1 26.5 17.5C26.5 12.9 23.3 13.1 23.3 13.1H21.3V15.6C21.3 15.6 21.4 18.8 18.2 18.8H13.6C13.6 18.8 11 18.8 11 21.3V25.1C11 25.1 10.6 27.5 16.2 27.5ZM18.5 25.7C18 25.7 17.6 25.3 17.6 24.8C17.6 24.3 18 23.9 18.5 23.9C19 23.9 19.4 24.3 19.4 24.8C19.4 25.3 19 25.7 18.5 25.7Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M17.4 7.5L10.5 17.3H15.4L14.2 24.5L21.5 14.7H16.5L17.4 7.5Z" fill="currentColor" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M9.5 14H20.5V19.5C20.5 22.5 18 24.5 15 24.5C12 24.5 9.5 22.5 9.5 19.5V14Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20.5 15.2H22.5C23.8 15.2 24.7 16.1 24.7 17.4C24.7 18.7 23.8 19.6 22.5 19.6H20.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 27H22.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13 11C12 9.5 14.5 8 13.5 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M17.2 11C16.2 9.5 18.7 8 17.7 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M12.5 5.5H19.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M13.5 5.5V11.5L7.6 23.2C6.9 24.6 7.9 26.2 9.5 26.2H22.5C24.1 26.2 25.1 24.6 24.4 23.2L18.5 11.5V5.5"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path d="M9.8 20.2H22.2" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2.5 2.5" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M21.8 10.2C20.2 7.5 17.6 6.2 15.2 6.8C13.6 6 10.6 6.8 8.8 9.2C6.8 11.9 7.2 16 9.5 18.4C10.4 19.3 11.6 19.5 12.2 19.3V24.6C12.2 25.8 13.4 26.4 14.5 25.8C15.5 25.2 15.7 23.6 15.7 21.8V19.6C17 19.8 18.4 19.5 19.5 18.8V23.4C19.5 25 20.6 26.2 22.1 26.2C23.5 26.2 24.5 25.1 24.5 23.4V15.5C24.5 13 23.2 11.2 21.8 10.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="13.5" cy="12" r="1.1" fill="currentColor" />
          <circle cx="18.2" cy="12" r="1.1" fill="currentColor" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="6.5" y="5.5" width="14" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 11H17M10 15H16M10 19H14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M16.5 25.5C19.2 18.5 22.4 13.2 26 9.5C24.8 14.2 22.4 19.2 18.8 26"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="7" y="7" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" transform="rotate(45 16 16)" />
          <circle cx="16" cy="11.5" r="2" fill="currentColor" />
          <circle cx="16" cy="20.5" r="2" fill="currentColor" />
          <circle cx="20.5" cy="16" r="2" fill="currentColor" />
          <path d="M13 8.5L16 11.5V20.5M16 11.5L20.5 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="10" y="12.5" width="3.2" height="3" stroke="currentColor" strokeWidth="1.2" />
          <rect x="14.2" y="12.5" width="3.2" height="3" stroke="currentColor" strokeWidth="1.2" />
          <rect x="18.4" y="12.5" width="3.2" height="3" stroke="currentColor" strokeWidth="1.2" />
          <rect x="14.2" y="8.6" width="3.2" height="3" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M5.5 17.5H24.2C25.5 16.5 26.8 15.8 27.6 16.2C28 17.5 27.2 19.5 25.5 20.5C23.4 23.6 19.2 25 14.5 25C8.8 25 5.5 21.8 5.5 17.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'threejs':
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M10.5 25.5L6.5 7.5L24.5 12.8L10.5 25.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M15.5 10.2L17.5 19.2L8.5 16.5L15.5 10.2Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M11 11.8L20 14.5L13 21" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
  }
}
