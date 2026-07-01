import { EventStatus } from '@/domain/event';

import type { AdminEventStatusView } from '../../model/admin-events-page.helpers';

import styles from './admin-event-status-badge.module.scss';

type AdminEventStatusBadgeProps = {
    label: string;
    status: AdminEventStatusView;
};

export function AdminEventStatusBadge({ label, status }: AdminEventStatusBadgeProps) {
    const variant =
        status === 'InProcess'
            ? 'active'
            : status === EventStatus.Finished
              ? 'finished'
              : status === EventStatus.Archive
                ? 'archive'
                : status === EventStatus.Draft
                  ? 'draft'
                  : 'active';

    return (
        <span
            className={[
                styles.adminEventStatusBadge,
                styles[`adminEventStatusBadge--${variant}`],
            ].join(' ')}
        >
            {label}
        </span>
    );
}
