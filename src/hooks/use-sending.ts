import { useState } from 'react';
import { toast } from 'sonner';

export type SendingWords<Result> = {
  loading: string;
  success:
    string | ((result: Result) => { message: string; description?: string });
  /** The title of a failure; the reason goes under it. */
  error: string;
};

type State<Result> = {
  sending: { answer: Promise<Result>; isFollowed: boolean } | null;
  failure: string | null;
};

const IDLE = { sending: null, failure: null };

const reasonOf = (error: unknown) =>
  error instanceof Error && error.message ? error.message : undefined;

/** Sends a form that can leave the screen before the answer comes. */
export function useSending<Result>(words: SendingWords<Result>) {
  const [{ sending, failure }, setState] = useState<State<Result>>(IDLE);

  /** `onSent` runs whether the form is still on the screen or not. */
  function send(answer: Promise<Result>, onSent: (result: Result) => void) {
    // An older answer never ends a newer sending
    const end = (failure: string | null) =>
      setState((current) =>
        current.sending?.answer === answer
          ? { sending: null, failure }
          : current
      );

    setState({ sending: { answer, isFollowed: false }, failure: null });
    void answer.then(
      (result) => {
        end(null);
        onSent(result);
      },
      (error: unknown) => end(reasonOf(error) ?? words.error)
    );
  }

  /** Call it when the form leaves the screen: a toast then says how the sending ends. */
  function followInMessage() {
    if (!sending || sending.isFollowed) return;
    const { answer } = sending;
    setState((current) =>
      current.sending?.answer === answer
        ? { ...current, sending: { answer, isFollowed: true } }
        : current
    );

    const id = toast.loading(words.loading);
    void answer.then(
      (result) => {
        const { success } = words;
        const { message, description } =
          typeof success === 'string'
            ? { message: success, description: undefined }
            : success(result);
        toast.success(message, { id, description });
      },
      (error: unknown) =>
        toast.error(words.error, { id, description: reasonOf(error) })
    );
  }

  const clearFailure = () =>
    setState((current) => ({ ...current, failure: null }));

  return {
    isSending: sending !== null,
    /** Why the last sending failed, for the form to show. */
    failure,
    send,
    followInMessage,
    clearFailure
  };
}
