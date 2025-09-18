'use client'

async function getMessageFromAPI(params) {
	const res = await fetch('http://localhost:3000/api/hello')

	return res.json()
}

const ButtonGetRequest = () => {
	const clickHandler = async () => {
		const { message } = await getMessageFromAPI()

		alert(message)
	}

	return (
		<button className="btn btn-ghost" onClick={clickHandler}>
			Get your request, quickly...
		</button>
	)
}

export default ButtonGetRequest
