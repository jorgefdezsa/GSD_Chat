import { useEffect, useRef } from 'react';
import { makeStyles } from '@fluentui/react-components';
import { MessageBubble } from './MessageBubble';
import type { Message } from '../types';

const useStyles = makeStyles({
  container: {
    flex: '1 1 0',
    overflowY: 'auto',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
  },
});

interface Props {
  messages: Message[];
}

export function MessageList({ messages }: Props) {
  const styles = useStyles();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className={styles.container}>
      {messages.map((m) => (
        <MessageBubble key={m.id} message={m} />
      ))}
      <div ref={endRef} />
    </div>
  );
}
