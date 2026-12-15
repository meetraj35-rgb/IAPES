import { render, screen } from '@testing-library/react';
import App from './App';

// Exercise the public homepage offline, without a Supabase account.
jest.mock('./config/testConnection', () => ({}));
jest.mock('./config/supabase', () => ({
  auth: {
    onAuthStateChange(notify) {
      notify('INITIAL_SESSION', null);
      return { data: { subscription: { unsubscribe: jest.fn() } } };
    },
  },
}));

// JSDOM does not measure the fixed header like the browser does.
beforeAll(() => {
  window.ResizeObserver = class {
    observe() {}
    disconnect() {}
  };
});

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

test('shows the team photo and keeps the three module links and application route', () => {
  render(<App />);
  expect(screen.getByAltText(/three interns/i)).toHaveAttribute(
    'src', expect.stringContaining('/images/intern-team.webp')
  );
  const routes = ['candidate-module', 'intern-module', 'admin'];
  const links = screen.getAllByRole('link', { name: /learn more about the/i });
  expect(links.map(link => link.getAttribute('href'))).toEqual(
    routes.map(path => '/' + path)
  );
  expect(screen.getByRole('link', { name: 'Apply Now' })).toHaveAttribute(
    'href', '/apply-now'
  );
});
