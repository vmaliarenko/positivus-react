import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';

afterEach(cleanup);

test('links the consultation and quote calls to the contact form', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/navigating the digital landscape/i);

  for (const label of ['Book a consultation', 'Request a quote', 'Get your free proposal']) {
    const link = screen.getByText(label);
    expect(link.getAttribute('href')).toBe('#contact');
  }
  expect(document.querySelector('#contact form')).not.toBeNull();
});

test('only links available sections and keeps placeholder controls inactive', () => {
  render(<App />);

  for (const link of screen.getAllByRole('link')) {
    const href = link.getAttribute('href');
    expect(href).not.toBe('#');
    if (href.startsWith('#')) {
      expect(document.getElementById(href.slice(1))).not.toBeNull();
    }
  }
  expect(screen.queryByRole('link', { name: /pricing|blog|privacy policy/i })).toBeNull();
  expect(screen.getByRole('button', { name: 'See all team' }).disabled).toBe(true);
});

test('opens one working-process step at a time', () => {
  render(<App />);
  const consultation = screen.getByRole('button', { name: /consultation/i });
  const research = screen.getByRole('button', { name: /research and strategy/i });

  expect(consultation.getAttribute('aria-expanded')).toBe('true');
  fireEvent.click(research);
  expect(consultation.getAttribute('aria-expanded')).toBe('false');
  expect(research.getAttribute('aria-expanded')).toBe('true');
});

test('shows demo feedback when valid contact details are submitted', () => {
  render(<App />);
  const section = document.getElementById('contact');
  const contact = within(section);
  const email = contact.getByLabelText('Email*');
  const message = contact.getByLabelText('Message*');

  expect(email.validity.valueMissing).toBe(true);
  fireEvent.change(email, { target: { value: 'visitor@example.test' } });
  fireEvent.change(message, { target: { value: 'Hello!' } });
  expect(email.form.checkValidity()).toBe(true);
  expect(fireEvent.submit(email.form)).toBe(false);
  expect(contact.getByRole('status').textContent).toMatch(/portfolio demo/i);
});

test('keeps newsletter signup in the browser and shows demo feedback', () => {
  render(<App />);
  const form = screen.getByRole('form', { name: 'Newsletter demo' });
  const newsletter = within(form);
  const email = newsletter.getByLabelText('Newsletter email');

  expect(form.checkValidity()).toBe(false);
  fireEvent.change(email, { target: { value: 'visitor@example.test' } });
  expect(form.checkValidity()).toBe(true);
  expect(fireEvent.submit(form)).toBe(false);
  expect(newsletter.getByRole('status').textContent).toMatch(/portfolio demo/i);
});
