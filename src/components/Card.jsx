function Card({ children, className = "" }) {
    return (
        <div className={`rounded-xl bg-white p-7 dark:bg-night-800 ${className}`}>
            {children}
        </div>
    )
}

export default Card