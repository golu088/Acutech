/*
 * @Author: Sandeep Kumar 
 * @Date: 2024-05-21 15:26:15 
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2024-05-21 16:48:39
 */


import { render, screen } from '@testing-library/react';
import HCS_disease_form_segment from './hcs_disease_form_segment';
import '@testing-library/jest-dom'
import QueryProviders from '../../../../../app/providers';
import axios from 'axios';
jest.mock('axios');
test('MyComponent should have a data-testid attribute', () => {

  render(<QueryProviders> <HCS_disease_form_segment tab_disease={undefined} tab_disease_group_form={undefined} tab_disease_group_list={undefined} disease_id={null} /></QueryProviders>);

  const inputRFItems = screen.queryAllByRole("inputRF");

  expect(inputRFItems).toHaveLength(2);
});