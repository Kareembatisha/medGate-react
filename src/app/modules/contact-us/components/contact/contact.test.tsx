import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Contact } from './contact';

const send = vi.hoisted(() => vi.fn(() => Promise.resolve()));
vi.mock('@providers', () => ({ contactRepository: { send } }));
const fire = vi.hoisted(() => vi.fn());
vi.mock('sweetalert2', () => ({ default: { fire } }));
vi.stubGlobal(
  'IntersectionObserver',
  class {
    observe() {}
    disconnect() {}
  },
);
afterEach(cleanup);

describe('Contact', () => {
  it('sends the API payload once the form is valid, then resets', async () => {
    const { container } = render(<Contact />);
    const button = screen.getByRole<HTMLButtonElement>('button');
    const type = (id: string, value: string) => fireEvent.change(container.querySelector(`#${id}`) as Element, { target: { value } });
    expect(button.disabled).toBe(true);

    type('name', 'Test');
    type('email', 'test@example.com');
    type('message', 'Hello');
    fireEvent.click(button);

    await waitFor(() => expect(send).toHaveBeenCalledWith({ name: 'Test', email: 'test@example.com', phone: '', message: 'Hello', company_name: '' }));
    await waitFor(() => expect(container.querySelector<HTMLInputElement>('#name')?.value).toBe(''));
  });

  it('shows the translation key for a failed request', async () => {
    send.mockRejectedValueOnce(new Error('offline'));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const { container } = render(<Contact />);
    for (const [id, value] of [['name', 'Test'], ['email', 'test@example.com'], ['message', 'Hello']]) {
      fireEvent.change(container.querySelector(`#${id}`) as Element, { target: { value } });
    }
    fireEvent.click(screen.getByRole('button'));

    await waitFor(() => expect(fire).toHaveBeenCalledWith(expect.objectContaining({ icon: 'error', title: 'CONTACT.TOAST.ERROR' })));
  });
});
