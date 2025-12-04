import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Research from '../research.jsx';
import { AuthContext } from '../../contexts/authContext.jsx';

// Mock child components
jest.mock('../../components/header.jsx', () => () => <div data-testid="header" />);
jest.mock('../../components/navbar.jsx', () => () => <div data-testid="navbar" />);
jest.mock('../../components/footer.jsx', () => () => <div data-testid="footer" />);

// Mock fetch globally
beforeAll(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({
        isPublic: true,
        experiences: [{ _id: '1', institution: 'Test Uni', role: 'Researcher', isPublic: true }],
        publications: [],
        bookChapters: [],
        otherMaterials: [],
        manuscriptsInPreparation: [],
        abstracts: [],
        presentations: []
      })
    })
  );
});

const renderWithAuth = (authValue) => {
  const Wrapper = ({ children }) => (
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  );
  return render(<Research />, { wrapper: Wrapper });
};

describe('Research Component', () => {
  beforeEach(() => {
    global.fetch.mockClear();
  });

  test('shows loading state initially', () => {
    render(<Research />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  test('renders public view without admin features', async () => {
    renderWithAuth({ user: null, token: null });
    
    await waitFor(() => {
      expect(screen.getByText(/Research/)).toBeInTheDocument();
    });
    
    expect(screen.queryByText(/Admin Mode/)).not.toBeInTheDocument();
  });

  test('renders admin controls', async () => {
    renderWithAuth({ user: { name: 'admin' }, token: 'fake-token' });
    
    await waitFor(() => {
      expect(screen.getByText('Research (Admin Mode)')).toBeInTheDocument();
    });
    
    expect(screen.getByLabelText(/Show Public Only/)).toBeInTheDocument();
  });

  test('shows edit form on edit button click', async () => {
    const user = userEvent.setup();
    renderWithAuth({ user: { name: 'admin' }, token: 'fake-token' });
    
    await waitFor(() => screen.getByRole('button', { name: /Edit/i }));
    await user.click(screen.getByRole('button', { name: /Edit/i }));
    
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Save Changes/i })).toBeInTheDocument();
  });
});


