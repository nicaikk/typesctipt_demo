import React, { useState } from 'react'
import { Button } from '@components/Button'

const ButtonDemo: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [clickCount, setClickCount] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState('primary')
  const [selectedSize, setSelectedSize] = useState('md')

  const handleClick = (variant: string) => {
    console.log(`${variant} button clicked!`)
    setClickCount(prev => prev + 1)
  }

  const handleAsyncClick = async () => {
    setLoading(true)
    // 模拟异步操作
    await new Promise(resolve => setTimeout(resolve, 2000))
    setLoading(false)
    handleClick('primary async')
  }

  const variants = [
    'primary', 'secondary', 'success', 'danger', 'warning', 'info',
    'light', 'dark', 'link', 'outline-primary', 'outline-secondary',
    'outline-success', 'outline-danger', 'outline-warning', 'outline-info'
  ]

  const sizes = ['xs', 'sm', 'md', 'lg', 'xl']
  const shapes = ['rectangle', 'rounded', 'pill', 'circle']

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Button Component Showcase
        </h2>
        <p className="text-gray-600 mb-6">
          Explore our collection of beautifully designed, customizable buttons
        </p>
        <div className="inline-flex items-center gap-4 bg-white p-4 rounded-xl shadow-md">
          <span className="font-medium text-gray-700">Total Clicks:</span>
          <span className="text-2xl font-bold text-primary-600">{clickCount}</span>
        </div>
      </div>

      {/* Variants Section */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b">
          🎨 Button Variants
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
          {variants.map(variant => (
            <Button
              key={variant}
              variant={variant as any}
              onClick={() => {
                handleClick(variant)
                setSelectedVariant(variant)
              }}
              className={selectedVariant === variant ? 'ring-2 ring-offset-2 ring-primary-500' : ''}
            >
              {variant}
            </Button>
          ))}
        </div>
      </section>

      {/* Sizes Section */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b">
          📏 Button Sizes
        </h3>
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {sizes.map(size => (
            <Button
              key={size}
              size={size as any}
              variant="primary"
              onClick={() => setSelectedSize(size)}
              className={selectedSize === size ? 'ring-2 ring-offset-2 ring-primary-500' : ''}
            >
              {size.toUpperCase()}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button size="xs" variant="primary">Extra Small</Button>
          <Button size="sm" variant="primary">Small</Button>
          <Button size="md" variant="primary">Medium</Button>
          <Button size="lg" variant="primary">Large</Button>
          <Button size="xl" variant="primary">Extra Large</Button>
        </div>
      </section>

      {/* Shapes Section */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b">
          🔘 Button Shapes
        </h3>
        <div className="flex flex-wrap items-center gap-6">
          {shapes.map(shape => (
            <Button
              key={shape}
              shape={shape as any}
              variant="primary"
              onClick={() => handleClick(shape)}
              icon={shape === 'circle' ? '🔘' : undefined}
            >
              {shape !== 'circle' && shape.charAt(0).toUpperCase() + shape.slice(1)}
            </Button>
          ))}
        </div>
      </section>

      {/* States Section */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b">
          🎭 Button States
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Loading State</h4>
              <div className="flex flex-wrap gap-4">
                <Button loading onClick={handleAsyncClick}>
                  Loading
                </Button>
                <Button loading loadingText="Processing...">
                  Custom Text
                </Button>
                <Button
                  loading={loading}
                  onClick={handleAsyncClick}
                  variant="success"
                >
                  {loading ? 'Processing...' : 'Start Process'}
                </Button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Disabled State</h4>
              <div className="flex flex-wrap gap-4">
                <Button disabled variant="primary">
                  Disabled
                </Button>
                <Button disabled variant="outline-primary">
                  Outline Disabled
                </Button>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Block Button</h4>
              <Button block variant="primary">
                Full Width Button
              </Button>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">With Shadow</h4>
              <div className="flex flex-wrap gap-4">
                <Button shadow variant="primary">
                  With Shadow
                </Button>
                <Button shadow variant="success">
                  Success Shadow
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Icons Section */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b">
          🎭 Icon Buttons
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          <Button icon="💾" iconPosition="left" variant="primary">
            Save
          </Button>
          <Button icon="📤" iconPosition="right" variant="success">
            Upload
          </Button>
          <Button icon="🔍" variant="info">
            Search
          </Button>
          <Button icon="❤️" variant="danger" />
          <Button icon="⭐" shape="circle" variant="warning" />
          <Button icon="⚙️" shape="circle" variant="dark" />
          <Button icon="📱" shape="pill" variant="primary">
            Mobile
          </Button>
          <Button icon="🚀" variant="outline-primary">
            Launch
          </Button>
        </div>
      </section>

      {/* Combined Examples */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b">
          🎪 Combined Examples
        </h3>
        <div className="space-y-6">
          <div className="flex flex-wrap gap-4">
            <Button
              variant="danger"
              size="lg"
              shape="pill"
              icon="🚨"
              shadow
              onClick={handleAsyncClick}
              loading={loading}
            >
              Emergency Alert
            </Button>
            <Button
              variant="success"
              size="sm"
              shape="circle"
              icon="✅"
              shadow
            />
            <Button
              variant="outline-primary"
              size="xl"
              shape="rounded"
              icon="🚀"
              block
            >
              Launch Mission
            </Button>
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section className="mb-12 bg-gray-900 rounded-xl p-6">
        <h3 className="text-2xl font-bold text-white mb-4">💻 Usage Example</h3>
        <pre className="text-gray-200 overflow-x-auto">
          <code>{`import { Button } from '@components/Button'

// Basic usage
<Button variant="primary" onClick={handleClick}>
  Click Me
</Button>

// With icon
<Button 
  icon="💾" 
  variant="success" 
  onClick={saveData}
>
  Save File
</Button>

// Loading state
<Button 
  loading={isLoading}
  loadingText="Processing..."
  variant="primary"
>
  Submit
</Button>

// Outline variant
<Button 
  variant="outline-primary"
  shape="pill"
  onClick={handleAction}
>
  Outline Button
</Button>

// Icon only
<Button 
  icon="❤️" 
  variant="danger" 
  shape="circle"
/>

// Block button
<Button 
  block 
  variant="primary"
>
  Full Width
</Button>`}</code>
        </pre>
      </section>
    </div>
  )
}

export default ButtonDemo