function Card({ title, children }) {
  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-md transition hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
      {title && (
        <h2 className="mb-2 text-center text-lg font-bold capitalize text-gray-800 dark:text-gray-100">{title}</h2>
      )}
      {children}
    </div>
  )
}

export default Card
