import { createHelloGreetings, getHelloMessage } from '@/lib/hello'
import { NextResponse } from 'next/server'

export async function GET() {
	const data = await getHelloMessage()
	return NextResponse.json(data)
}

export async function POST(req) {
	const { name } = await req.json()

	const greeting = await createHelloGreetings(name)

	return NextResponse.json(greeting)
}
