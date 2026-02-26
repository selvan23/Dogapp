import React from 'react';
import renderer from 'react-test-renderer';
import App from '../App';

test('renders super app root', () => {
  renderer.create(<App />);
});
