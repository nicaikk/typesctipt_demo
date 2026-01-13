import { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'danger' 
  | 'warning' 
  | 'info' 
  | 'light' 
  | 'dark'
  | 'link'
  | 'outline-primary'
  | 'outline-secondary'
  | 'outline-success'
  | 'outline-danger'
  | 'outline-warning'
  | 'outline-info'

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export type ButtonShape = 'rectangle' | 'rounded' | 'pill' | 'circle'

export type ButtonIconPosition = 'left' | 'right' | 'only'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 按钮变体样式 */
  variant?: ButtonVariant
  /** 按钮尺寸 */
  size?: ButtonSize
  /** 按钮形状 */
  shape?: ButtonShape
  /** 是否加载中 */
  loading?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 是否为块级按钮 */
  block?: boolean
  /** 图标组件或文本 */
  icon?: ReactNode
  /** 图标位置 */
  iconPosition?: ButtonIconPosition
  /** 点击事件 */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
  /** 自定义类名 */
  className?: string
  /** 子元素 */
  children?: ReactNode
  /** 加载时显示的文本 */
  loadingText?: string
  /** 是否显示边框阴影 */
  shadow?: boolean
  /** 是否显示悬停效果 */
  hoverable?: boolean
  /** 是否显示点击波纹效果 */
  ripple?: boolean
}