import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <title>Logo de Hatuey</title>
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            {...props}
        >
            <title>WhatsApp</title>
            <path d="M16.75 13.96c.25.13.41.2.52.34.11.14.16.3.16.56 0 .25-.06.49-.16.63-.1.14-.32.28-.63.4-.3.13-1.03.5-1.68.25-.65-.25-1.22-.61-1.73-1.08-.5-.48-1.02-1.1-1.32-1.73-.3-.63-.2-1.12.08-1.4.28-.28.56-.4.75-.48.2-.08.34-.04.48.08.13.13.2.3.28.4.08.1.13.2.16.25.04.06.04.1.02.18-.03.08-.06.13-.1.2-.04.08-.08.13-.13.18-.04.05-.08.08-.08.13 0 .04.01.08.04.1.03.03.06.06.1.1.2.2.45.42.75.63.3.2.5.3.64.34.14.04.2.01.25-.04.05-.05.1-.13.18-.28.08-.15.15-.18.25-.18.1 0 .23.05.34.1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.78 0 3.47-.46 4.95-1.27l3.05.76-.78-3.02C21.54 16.47 22 14.28 22 12c0-5.52-4.48-10-10-10zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
        </svg>
    )
}
