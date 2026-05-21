import { makeStyles, Text, tokens } from '@fluentui/react-components';
import { MessageList } from './components/MessageList';
import { ChatInput } from './components/ChatInput';
import { useChat } from './hooks/useChat';

const useStyles = makeStyles({
  app: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    backgroundColor: tokens.colorNeutralBackground1,
  },
  header: {
    padding: '12px 20px',
    borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
    backgroundColor: tokens.colorNeutralBackground2,
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  headerDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: tokens.colorBrandBackground,
    flexShrink: 0,
  },
  empty: {
    flex: '1 1 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: tokens.colorNeutralForeground4,
  },
});

function App() {
  const styles = useStyles();
  const { messages, streaming, sendMessage } = useChat();

  return (
    <div className={styles.app}>
      <div className={styles.header}>
        <div className={styles.headerDot} />
        <Text size={500} weight="semibold">Foundry Chat</Text>
        <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>gpt-4.1</Text>
      </div>
      {messages.length === 0 ? (
        <div className={styles.empty}>
          <Text size={300}>Escribe un mensaje para comenzar</Text>
        </div>
      ) : (
        <MessageList messages={messages} />
      )}
      <ChatInput onSend={sendMessage} disabled={streaming} />
    </div>
  );
}

export default App;
