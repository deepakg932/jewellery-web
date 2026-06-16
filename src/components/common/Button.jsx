import React from 'react'

const Button = ({ children, variant = 'primary', size = 'md', className = '', onClick, disabled = false, type = 'button', icon: Icon }) => {
  const variants = {
    primary: 'bg-[#1a1a1a] text-white hover:bg-[#b76e79]',
    outline: 'border-2 border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white',
    accent: 'bg-[#b76e79] text-white hover:bg-[#9a5a65]',
    ghost: 'hover:bg-gray-100 text-gray-700'
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  )
}

export default Button