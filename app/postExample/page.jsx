import { createHelloGreetings } from '@/lib/hello'

const PostExample = () => {
	const { message } = createHelloGreetings('Andrew')

	return (
		<section className="content">
			<h1 className="section-title">POST Request</h1>

			{message && <p>{message}</p>}
		</section>
	)
}

export default PostExample
