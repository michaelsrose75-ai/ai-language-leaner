import React from 'react';
import { render } from '@testing-library/react-native';

// Centralized render helper in case we need to wrap with context/providers
export function renderWithProviders(ui, options = {}) {
  // Could wrap with Redux/Navigation/Theme providers here if needed later
  return render(ui, options);
}

export default renderWithProviders;
