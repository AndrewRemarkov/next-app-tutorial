'use client'

const Button = () => {
	return (
		<button
			className="btn btn-ghost"
			onClick={() => alert('Here we go again...')}
		>
			Click me, i'm client-event!
		</button>
	)
}

export default Button
