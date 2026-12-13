import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders the mock businesses', () => {
  render(<App />);
  expect(screen.getByText('MarginOtto Pizzeria')).toBeInTheDocument();
  expect(screen.getAllByRole('img')).toHaveLength(3);
});

test('logs the search with the parameters the Yelp API expects', () => {
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  render(<App />);

  fireEvent.change(screen.getByLabelText('Search businesses'), {
    target: { value: 'pizza' },
  });
  fireEvent.change(screen.getByLabelText('Location'), {
    target: { value: 'Taguatinga' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Highest Rated' }));
  fireEvent.click(screen.getByRole('button', { name: "Let's Go" }));

  expect(log).toHaveBeenCalledWith(
    'Searching Yelp with pizza, Taguatinga, rating'
  );
  log.mockRestore();
});
