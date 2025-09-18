import ButtonGetRequest from '@/components/ButtonGetRequest'
import { getHelloMessage } from '@/lib/hello'

const GetExample = () => {
	const { message } = getHelloMessage()

	return (
		<div>
			<section className="content">
				<h1 className="section-title">Get Request</h1>
				<ButtonGetRequest />
			</section>
		</div>
	)
}

export default GetExample
