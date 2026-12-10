function Input({ type = 'text', value, onChange, placeholder, label }) {
  return (
    <label className="flex flex-1 flex-col gap-1 text-sm font-medium text-gray-700 dark:text-gray-200">
      {label}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-base font-normal text-gray-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
      />
    </label>
  )
}

export default Input
