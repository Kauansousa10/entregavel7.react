function ErrorMessage({ children }) {
  return (
    <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-4 text-center text-red-800">
      {children}
    </div>
  )
}

export default ErrorMessage
