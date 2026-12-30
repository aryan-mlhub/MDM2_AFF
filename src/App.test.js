import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders title banner and Netflix card with Play toggle', () => {
  render(<App />);
  expect(screen.getByText(/Featured Stream/i)).toBeInTheDocument();
  expect(screen.getByText('Netflix')).toBeInTheDocument();
  expect(screen.getByText('Dark Signal')).toBeInTheDocument();

  const playButton = screen.getByRole('button', { name: /play/i });
  expect(playButton).toHaveAttribute('aria-pressed', 'false');

  fireEvent.click(playButton);
  expect(playButton).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: /playing/i })).toBeInTheDocument();
});
