import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Button } from '@/components/ui/button'

describe('Button Component', () => {
    it('renders correctly', () => {
        render(<Button>Click me</Button>)
        const button = screen.getByRole('button', { name: /click me/i })
        expect(button).toBeDefined()
    })

    it('renders with custom class', () => {
        render(<Button className="custom-class">Click me</Button>)
        const button = screen.getByRole('button', { name: /click me/i })
        expect(button.className).toContain('custom-class')
    })
})
