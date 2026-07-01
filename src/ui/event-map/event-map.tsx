import styles from './event-map.module.scss';

type EventMapProps = {
    latitude: number;
    longitude: number;
    title: string;
    className?: string;
};

function createMapEmbedUrl(latitude: number, longitude: number) {
    const offset = 0.004;

    const left = longitude - offset;
    const right = longitude + offset;
    const bottom = latitude - offset;
    const top = latitude + offset;

    const searchParams = new URLSearchParams({
        bbox: `${left},${bottom},${right},${top}`,
        layer: 'mapnik',
        marker: `${latitude},${longitude}`,
    });

    return `https://www.openstreetmap.org/export/embed.html?${searchParams.toString()}`;
}

export function EventMap({ className, latitude, longitude, title }: EventMapProps) {
    return (
        <div className={[styles.eventMap, className].filter(Boolean).join(' ')}>
            <div className={styles.eventMap__viewport}>
                <iframe
                    className={styles.eventMap__frame}
                    loading="lazy"
                    src={createMapEmbedUrl(latitude, longitude)}
                    title={title}
                />
            </div>
        </div>
    );
}
