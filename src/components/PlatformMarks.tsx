interface MarkProps {
  className?: string;
}

export function UpworkMark({ className = "h-5 w-5" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    </svg>
  );
}

export function FiverrMark({ className = "h-5 w-5" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.2 4.3h-1.5C8.95 4.3 7.4 5.9 7.4 8.6v1.2H5.6v2.75h1.8v6.85h3.4v-6.85h3.6v6.85h3.4V9.8h-7V8.65c0-.95.55-1.5 1.55-1.5h.85V4.3z" />
      <circle cx="16.1" cy="5.95" r="1.8" />
    </svg>
  );
}

export function LinkedInMark({ className = "h-4 w-4" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.24 6.94 1.97 1.97 0 0 0 5.25 3ZM20.44 13.4c0-3.28-1.75-4.9-4.23-4.9-1.94 0-2.82 1.07-3.3 1.82V8.5H9.54V20h3.37v-6.06c0-1.6.3-3.14 2.28-3.14 1.95 0 1.98 1.82 1.98 3.24V20h3.27v-6.6Z" />
    </svg>
  );
}
