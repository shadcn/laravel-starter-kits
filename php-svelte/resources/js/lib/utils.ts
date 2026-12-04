import type { LinkComponentBaseProps } from '@inertiajs/core';

export function toUrl(
    href: NonNullable<LinkComponentBaseProps['href']>,
): string {
    return typeof href === 'string' ? href : href.url;
}

export { cn } from 'cn';
