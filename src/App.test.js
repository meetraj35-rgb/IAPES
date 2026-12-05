import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the IAPES home page', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', {
      name: /Introduction to the IAPES Internship System/i
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('link', {
      name: /Explore Modules/i
    })
  ).toBeInTheDocument();
});