import { makeStyles, Text, tokens } from '@fluentui/react-components';
import type { Message } from '../types';

const useStyles = makeStyles({
  wrapper: {
    display: 'flex',
    marginBottom: '8px',
  },
  wrapperUser: {
    justifyContent: 'flex-end',
  },
  wrapperAssistant: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '70%',
    padding: '10px 14px',
    borderRadius: '12px',
    wordBreak: 'break-word',
    whiteSpace: 'pre-wrap',
  },
  bubbleUser: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
    borderBottomRightRadius: '2px',
  },
  bubbleAssistant: {
    backgroundColor: tokens.colorNeutralBackground3,
    color: tokens.colorNeutralForeground1,
    borderBottomLeftRadius: '2px',
  },
  bubbleError: {
    backgroundColor: tokens.colorStatusDangerBackground1,
    color: tokens.colorStatusDangerForeground1,
    borderBottomLeftRadius: '2px',
  },
});

interface Props {
  message: Message;
}

export function MessageBubble({ message }: Props) {
  const styles = useStyles();
  const isUser = message.role === 'user';
  const isError = message.role === 'error';

  return (
    <div
      className={`${styles.wrapper} ${isUser ? styles.wrapperUser : styles.wrapperAssistant}`}
    >
      <div
        className={`${styles.bubble} ${
          isUser
            ? styles.bubbleUser
            : isError
            ? styles.bubbleError
            : styles.bubbleAssistant
        }`}
      >
        <Text>{message.content || '▌'}</Text>
      </div>
    </div>
  );
}
