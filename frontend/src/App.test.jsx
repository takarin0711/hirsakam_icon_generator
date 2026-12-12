import { render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  // App はマウント時にバックエンドへ問い合わせるため、ネットワークをモックする
  vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('network disabled in tests'))));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test('アプリのタイトルが表示される', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Hirsakam Icon Generator/ })).toBeInTheDocument();
});
