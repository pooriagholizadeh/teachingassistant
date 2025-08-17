import { render, screen } from '@testing-library/react';
import App from './App';

test('renders login by default', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
});
test('renders register button', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
});
test('renders teacher dashboard when user is a teacher', () => {
  const user = { role: 'teacher' };
  localStorage.setItem('user', JSON.stringify(user));
  render(<App />);
  expect(screen.getByText(/teacher dashboard/i)).toBeInTheDocument();
});
test('renders student dashboard when user is a student', () => {
  const user = { role: 'student' };
  localStorage.setItem('user', JSON.stringify(user));
  render(<App />);
  expect(screen.getByText(/student dashboard/i)).toBeInTheDocument();
});
test('renders login when user is not authenticated', () => {
  localStorage.removeItem('user');
  render(<App />);
  expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
});
test('renders register when user is not authenticated', () => {
  localStorage.removeItem('user');
  render(<App />);
  expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
});
test('renders private route when user is authenticated', () => {
  const user = { role: 'teacher' };
  localStorage.setItem('user', JSON.stringify(user));
  render(<App />);
  expect(screen.getByText(/private route/i)).toBeInTheDocument();
});
test('renders private route when user is authenticated as student', () => {
  const user = { role: 'student' };
  localStorage.setItem('user', JSON.stringify(user));
  render(<App />);
  expect(screen.getByText(/private route/i)).toBeInTheDocument();
});
test('renders private route when user is authenticated as teacher', () => {
  const user = { role: 'teacher' };
  localStorage.setItem('user', JSON.stringify(user));
  render(<App />);
  expect(screen.getByText(/private route/i)).toBeInTheDocument();
});
test('renders private route when user is authenticated as student', () => {
  const user = { role: 'student' };
  localStorage.setItem('user', JSON.stringify(user));
  render(<App />);
  expect(screen.getByText(/private route/i)).toBeInTheDocument();
});
