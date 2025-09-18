export function getHelloMessage(params) {
	return { message: 'Hello from shared module!' }
}

export function createHelloGreetings(name) {
	return { message: `Hello ${name}, from shared module!` }
}
