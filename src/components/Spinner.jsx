function Spinner() {
  return (
    <div className="flex items-center justify-center gap-3 py-8 text-gray-600 dark:text-gray-300" role="status">
      <div className="h-6 w-6 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
      <span>Carregando...</span>
    </div>
  )
}

export default Spinner
