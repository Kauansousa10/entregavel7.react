const variants = {
  default: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-100',
  primary: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-100',
  success: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100',
}

function Badge({ variant = 'default', children }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${variants[variant]}`}>
      {children}
    </span>
  )
}

export default Badge
