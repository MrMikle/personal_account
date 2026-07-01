'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';

import { Pagination } from '@/ui/pagination';

import { type EventParticipant, EventParticipantType } from '@/domain/event';

import {
    type AdminEventParticipantsTab,
    formatNullableText,
    formatPersonName,
    getPaginatedParticipants,
    getParticipantPaginationMeta,
    splitParticipantsByType,
} from '../../model/admin-event-details-page.helpers';

import styles from './admin-event-participants.module.scss';

type AdminEventParticipantsLabels = {
    additionalInfo: string;
    externalParticipants: string;
    innerParticipants: string;
    nextPage: string;
    page: string;
    previousPage: string;
};

type AdminEventParticipantsProps = {
    avatarSrcByParticipantId: Record<string, string | null>;
    emptyValue: string;
    labels: AdminEventParticipantsLabels;
    participants: EventParticipant[];
};

function getInitialTab(participants: EventParticipant[]): AdminEventParticipantsTab {
    const hasInnerParticipants = participants.some(
        (participant) => participant.participantType === EventParticipantType.Inner,
    );

    return hasInnerParticipants ? EventParticipantType.Inner : EventParticipantType.External;
}

export function AdminEventParticipants({
    avatarSrcByParticipantId,
    emptyValue,
    labels,
    participants,
}: AdminEventParticipantsProps) {
    const [activeTab, setActiveTab] = useState<AdminEventParticipantsTab>(() =>
        getInitialTab(participants),
    );
    const [pageByTab, setPageByTab] = useState<Record<AdminEventParticipantsTab, number>>({
        [EventParticipantType.Inner]: 1,
        [EventParticipantType.External]: 1,
    });

    const participantsByType = useMemo(() => splitParticipantsByType(participants), [participants]);
    const activeParticipants = participantsByType[activeTab];
    const paginationMeta = getParticipantPaginationMeta(
        pageByTab[activeTab],
        activeParticipants.length,
    );
    const visibleParticipants = getPaginatedParticipants(
        activeParticipants,
        paginationMeta.pageNumber,
    );

    if (participants.length === 0) {
        return null;
    }

    function handleTabChange(nextTab: AdminEventParticipantsTab) {
        setActiveTab(nextTab);
    }

    function handlePageChange(nextPage: number) {
        setPageByTab((currentValue) => ({
            ...currentValue,
            [activeTab]: nextPage,
        }));
    }

    return (
        <section className={styles.adminEventParticipants}>
            <div className={styles.adminEventParticipants__tabs} role="tablist">
                <button
                    className={[
                        styles.adminEventParticipants__tab,
                        activeTab === EventParticipantType.Inner
                            ? styles['adminEventParticipants__tab--active']
                            : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                    role="tab"
                    type="button"
                    aria-selected={activeTab === EventParticipantType.Inner}
                    onClick={() => handleTabChange(EventParticipantType.Inner)}
                >
                    {labels.innerParticipants}
                </button>

                <button
                    className={[
                        styles.adminEventParticipants__tab,
                        activeTab === EventParticipantType.External
                            ? styles['adminEventParticipants__tab--active']
                            : null,
                    ]
                        .filter(Boolean)
                        .join(' ')}
                    role="tab"
                    type="button"
                    aria-selected={activeTab === EventParticipantType.External}
                    onClick={() => handleTabChange(EventParticipantType.External)}
                >
                    {labels.externalParticipants}
                </button>
            </div>

            <div className={styles.adminEventParticipants__list}>
                {visibleParticipants.map((participant) =>
                    participant.participantType === EventParticipantType.Inner ? (
                        <article
                            key={participant.id}
                            className={styles.adminEventParticipants__innerItem}
                        >
                            <div
                                className={styles.adminEventParticipants__avatar}
                                aria-hidden="true"
                            >
                                {avatarSrcByParticipantId[participant.id] ? (
                                    <Image
                                        fill
                                        unoptimized
                                        alt=""
                                        className={styles.adminEventParticipants__avatarImage}
                                        sizes="48px"
                                        src={avatarSrcByParticipantId[participant.id]!}
                                    />
                                ) : (
                                    <span
                                        className={styles.adminEventParticipants__avatarPlaceholder}
                                    />
                                )}
                            </div>

                            <div className={styles.adminEventParticipants__innerInfo}>
                                <p className={styles.adminEventParticipants__name}>
                                    {formatPersonName(participant.user, emptyValue)}
                                </p>
                                <p className={styles.adminEventParticipants__mutedText}>
                                    {formatNullableText(participant.user?.email, emptyValue)}
                                </p>
                            </div>
                        </article>
                    ) : (
                        <article
                            key={participant.id}
                            className={styles.adminEventParticipants__externalItem}
                        >
                            <div className={styles.adminEventParticipants__externalMainInfo}>
                                <p className={styles.adminEventParticipants__name}>
                                    {formatNullableText(participant.name, emptyValue)}
                                </p>
                                <p className={styles.adminEventParticipants__mutedText}>
                                    {formatNullableText(participant.email, emptyValue)}
                                </p>
                                <p className={styles.adminEventParticipants__mutedText}>
                                    {formatNullableText(participant.phone, emptyValue)}
                                </p>
                            </div>

                            <div className={styles.adminEventParticipants__additionalInfo}>
                                <p className={styles.adminEventParticipants__mutedText}>
                                    {labels.additionalInfo}
                                </p>
                                <p className={styles.adminEventParticipants__text}>
                                    {formatNullableText(participant.additionalInfo, emptyValue)}
                                </p>
                            </div>
                        </article>
                    ),
                )}
            </div>

            <Pagination
                meta={paginationMeta}
                nextLabel={labels.nextPage}
                pageLabel={labels.page}
                previousLabel={labels.previousPage}
                onPageChange={handlePageChange}
            />
        </section>
    );
}
