import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { JSDOM } from 'jsdom';

const { window } = new JSDOM('');
Object.assign(globalThis, { window, document: window.document, IS_REACT_ACT_ENVIRONMENT: true });

// After the globals: React looks for a browser once, while it loads
const { act, createElement } = await import('react');
const { createRoot } = await import('react-dom/client');
const { toast } = await import('sonner');
const { useSending } = await import('../src/hooks/use-sending.ts');

const WORDS = {
  loading: 'Adding the plant…',
  success: (plant) => ({ message: 'Plant added', description: plant }),
  error: 'The plant was not added'
};

let form;
let root;
let sent;

beforeEach(async () => {
  sent = [];
  root = createRoot(document.createElement('div'));
  function Form() {
    form = useSending(WORDS);
    return null;
  }
  await act(() => root.render(createElement(Form)));
});

afterEach(async () => {
  await act(() => root.unmount());
  toast.dismiss();
});

const toasts = () =>
  toast.getToasts().map(({ type, title, description }) => [type, title, description]);

/** Sends a plant and gives back the two ways its answer can come. */
async function send() {
  const { promise, resolve, reject } = Promise.withResolvers();
  await act(() => form.send(promise, (plant) => sent.push(plant)));
  return {
    succeed: (plant) => act(async () => resolve(plant)),
    fail: (error) => act(async () => reject(error))
  };
}

const leave = () => act(() => form.followInMessage());

test('a form on the screen hears of a success without a toast', async () => {
  const request = await send();
  assert.equal(form.isSending, true);
  await request.succeed('Fern');
  assert.equal(form.isSending, false);
  assert.deepEqual(sent, ['Fern']);
  assert.deepEqual(toasts(), []);
});

test('a form on the screen gets the reason of a failure without a toast', async () => {
  const request = await send();
  await request.fail(new Error('No connection'));
  assert.equal(form.isSending, false);
  assert.equal(form.failure, 'No connection');
  assert.deepEqual(sent, []);
  assert.deepEqual(toasts(), []);
});

test('a failure without a reason still says that something failed', async () => {
  const request = await send();
  await request.fail(undefined);
  assert.equal(form.failure, WORDS.error);
});

test('a toast follows a form that was left to its success', async () => {
  const request = await send();
  await leave();
  assert.deepEqual(toasts(), [['loading', 'Adding the plant…', undefined]]);
  await request.succeed('Fern');
  assert.deepEqual(toasts(), [['success', 'Plant added', 'Fern']]);
  assert.deepEqual(sent, ['Fern']);
});

test('a toast follows a form that was left to its failure, and the form keeps the reason', async () => {
  const request = await send();
  await leave();
  await request.fail(new Error('No connection'));
  assert.deepEqual(toasts(), [['error', 'The plant was not added', 'No connection']]);
  assert.equal(form.failure, 'No connection');
});

test('a form left twice during one sending has one toast', async () => {
  const request = await send();
  await leave();
  await leave();
  assert.equal(toasts().length, 1);
  await request.succeed('Fern');
  assert.equal(toasts().length, 1);
});

test('the toast ends even when the form is gone from the page', async () => {
  const request = await send();
  await leave();
  await act(() => root.render(null));
  await request.succeed('Fern');
  assert.deepEqual(toasts(), [['success', 'Plant added', 'Fern']]);
});

test('leaving a form that sends nothing shows nothing', async () => {
  await leave();
  assert.deepEqual(toasts(), []);
});

test('an older answer does not end a newer sending', async () => {
  const older = await send();
  const newer = await send();
  await older.fail(new Error('No connection'));
  assert.equal(form.isSending, true);
  assert.equal(form.failure, null);
  await newer.succeed('Aloe');
  assert.equal(form.isSending, false);
});

test('a new sending and the form itself can clear the last failure', async () => {
  await (await send()).fail(new Error('No connection'));
  await act(() => form.clearFailure());
  assert.equal(form.failure, null);
  await (await send()).fail(new Error('No connection'));
  await send();
  assert.equal(form.failure, null);
});
