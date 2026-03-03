import { render, screen, fireEvent } from '@testing-library/react';
import { CounterLayout } from './CounterLayout';

describe('Counter Layout Component', () => {
  const mockProps = {
    count: 0,
    onIncrement: jest.fn(),
    onDecrement: jest.fn(),
    onReset: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the count value', () => {
    render(<CounterLayout {...mockProps} count={42} />);
    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('should call onIncrement when increment button is clicked', () => {
    render(<CounterLayout {...mockProps} />);
    const incrementButton = screen.getByText('+');
    
    fireEvent.click(incrementButton);
    
    expect(mockProps.onIncrement).toHaveBeenCalledTimes(1);
  });

  it('should call onDecrement when decrement button is clicked', () => {
    render(<CounterLayout {...mockProps} />);
    const decrementButton = screen.getByText('-');
    
    fireEvent.click(decrementButton);
    
    expect(mockProps.onDecrement).toHaveBeenCalledTimes(1);
  });

  it('should call onReset when reset button is clicked', () => {
    render(<CounterLayout {...mockProps} />);
    const resetButton = screen.getByText('Reset');
    
    fireEvent.click(resetButton);
    
    expect(mockProps.onReset).toHaveBeenCalledTimes(1);
  });

  it('should render title correctly', () => {
    render(<CounterLayout {...mockProps} />);
    expect(screen.getByText('Counter Entity')).toBeInTheDocument();
  });
});
