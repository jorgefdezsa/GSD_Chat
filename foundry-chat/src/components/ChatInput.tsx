import { useRef } from 'react';
import {
  Button,
  Textarea,
  makeStyles,
  tokens,
} from '@fluentui/react-components';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    gap: '8px',
    padding: '12px 16px',
    borderTop: `1px solid ${tokens.colorNeutralStroke1}`,
    backgroundColor: tokens.colorNeutralBackground1,
    alignItems: 'flex-end',
    flexShrink: 0,
  },
  textarea: {
    flex: '1 1 0',
  },
});

interface Props {
  onSend: (text: string) => void;
  disabled: boolean;
}

export function ChatInput({ onSend, disabled }: Props) {
  const styles = useStyles();
  const ref = useRef<HTMLTextAreaElement>(null);

  const submit = () => {
    const val = ref.current?.value.trim();
    if (val) {
      onSend(val);
      if (ref.current) ref.current.value = '';
    }
  };

  return (
    <div className={styles.container}>
      <Textarea
        ref={ref}
        className={styles.textarea}
        placeholder="Escribe un mensaje… (Enter para enviar, Shift+Enter para nueva línea)"
        disabled={disabled}
        resize="none"
        rows={2}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
      />
      <Button
        appearance="primary"
        disabled={disabled}
        onClick={submit}
      >
        Enviar
      </Button>
    </div>
  );
}
