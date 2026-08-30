import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders the clicker game', () => {
  const { getByLabelText, getByAltText } = render(<App />);
  expect(getByAltText(/virus clicker/i)).toBeInTheDocument();
  expect(getByLabelText(/infect/i)).toBeInTheDocument();
});
