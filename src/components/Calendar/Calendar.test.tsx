import { render, screen } from '@testing-library/react';
import Calendar from './Calendar';

describe('Calendar', () => {
  test('renders calendar title', () => {
    render(<Calendar date={new Date('2022-10-03')} />);
    expect(screen.getByText(/October/i)).toBeInTheDocument();
  });
});
