import { subscribe, unsubscribe } from './resources/API';
import { useEffect, useState } from 'react';

export function Effects(props: { sourceId: string }) {
    const [sourceName, setSourceName] = useState<string | null>(null);
    const [lastMessage, setLastMessage] = useState<string | number>('-1');

    useEffect(() => {
        const { sourceId } = props;
        setSourceName(sourceId);
        setLastMessage(-1);

        const messageHandler = (message: string) => {
            setLastMessage(message);
        };

        subscribe(sourceId, messageHandler);

        return () => {
            unsubscribe(sourceId, messageHandler);
        };
    }, [props.sourceId]);

    return (
        <div>
            {sourceName}: {lastMessage}
        </div>
    );
}
