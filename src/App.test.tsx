import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { LanguageProvider } from './i18n';

describe('App placeholder', () => {
  it('shows the Demo banner and switches language without touching history', () => {
    const historyLength = window.history.length;
    render(
      <LanguageProvider>
        <App />
      </LanguageProvider>,
    );
    expect(screen.getByRole('note')).toHaveTextContent('Simulated / Demo');

    fireEvent.click(screen.getByRole('button', { name: 'Deutsch' }));
    expect(screen.getByRole('note')).toHaveTextContent('Simuliert / Demo');
    expect(window.history.length).toBe(historyLength);
  });
});
