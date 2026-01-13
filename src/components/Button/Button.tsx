import React, { useRef } from 'react'
import clsx from 'clsx'
import styles from './Button.module.css'
import { ButtonProps } from './types'

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  shape = 'rectangle',
  loading = false,
  disabled = false,
  block = false,
  icon,
  iconPosition = 'left',
  className = '',
  children,
  onClick,
  type = 'button',
  loadingText = 'Loading...',
  shadow = false,
  hoverable = true,
  ripple = true,
  style,
  ...rest
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (loading || disabled) {
      event.preventDefault()
      return
    }

    // 波纹效果
    if (ripple && buttonRef.current) {
      const button = buttonRef.current
      const circle = document.createElement('span')
      const diameter = Math.max(button.clientWidth, button.clientHeight)
      const radius = diameter / 2

      circle.style.width = circle.style.height = `${diameter}px`
      circle.style.left = `${event.clientX - button.offsetLeft - radius}px`
      circle.style.top = `${event.clientY - button.offsetTop - radius}px`
      circle.classList.add(styles.ripple)

      const rippleEl = button.getElementsByClassName(styles.ripple)[0]
      if (rippleEl) {
        rippleEl.remove()
      }

      button.appendChild(circle)
    }

    onClick?.(event)
  }

  // 确定是否只显示图标
  const isIconOnly = !children || iconPosition === 'only'

  // 构建 CSS 类名
  const buttonClasses = clsx(
    styles.button,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    styles[`shape-${shape}`],
    loading && styles.loading,
    disabled && styles.disabled,
    block && styles.block,
    shadow && 'shadow-lg',
    hoverable && 'transition-transform hover:-translate-y-0.5',
    className
  )

  // 变体样式类
  const variantClasses = {
    'primary': 'bg-primary-600 hover:bg-primary-700 text-white border-transparent',
    'secondary': 'bg-secondary-600 hover:bg-secondary-700 text-white border-transparent',
    'success': 'bg-green-600 hover:bg-green-700 text-white border-transparent',
    'danger': 'bg-red-600 hover:bg-red-700 text-white border-transparent',
    'warning': 'bg-yellow-500 hover:bg-yellow-600 text-white border-transparent',
    'info': 'bg-blue-500 hover:bg-blue-600 text-white border-transparent',
    'light': 'bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-300',
    'dark': 'bg-gray-800 hover:bg-gray-900 text-white border-transparent',
    'link': 'bg-transparent hover:bg-transparent text-primary-600 underline p-0 border-transparent',
    'outline-primary': 'bg-transparent hover:bg-primary-50 text-primary-600 border-primary-600',
    'outline-secondary': 'bg-transparent hover:bg-secondary-50 text-secondary-600 border-secondary-600',
    'outline-success': 'bg-transparent hover:bg-green-50 text-green-600 border-green-600',
    'outline-danger': 'bg-transparent hover:bg-red-50 text-red-600 border-red-600',
    'outline-warning': 'bg-transparent hover:bg-yellow-50 text-yellow-600 border-yellow-600',
    'outline-info': 'bg-transparent hover:bg-blue-50 text-blue-600 border-blue-600',
  }

  return (
    <button
      ref={buttonRef}
      className={`${buttonClasses} ${variantClasses[variant]}`}
      disabled={disabled || loading}
      onClick={handleClick}
      type={type}
      aria-busy={loading}
      aria-label={isIconOnly && typeof icon === 'string' ? icon : undefined}
      style={style}
      {...rest}
    >
      {loading ? (
        <>
          <span className={styles.spinner}>⟳</span>
          <span className={styles.label}>{loadingText}</span>
        </>
      ) : (
        <>
          {icon && (iconPosition === 'left' || isIconOnly) && (
            <span className={isIconOnly ? styles.iconOnly : styles.iconLeft}>
              {icon}
            </span>
          )}
          
          {children && !isIconOnly && (
            <span className={styles.label}>{children}</span>
          )}
          
          {icon && iconPosition === 'right' && !isIconOnly && (
            <span className={styles.iconRight}>{icon}</span>
          )}
        </>
      )}
    </button>
  )
}

export default Button