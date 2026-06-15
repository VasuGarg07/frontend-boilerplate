import { render, screen } from '@testing-library/react'

function Hello() {
  return <h1>Welcome</h1>
}

test('shows the heading', () => {
  render(<Hello />)
  expect(screen.getByText('Welcome')).toBeInTheDocument()
})