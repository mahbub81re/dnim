import { NextRequest, NextResponse } from 'next/server'

type Profile = {
	id: string
	name: string
	email?: string
	createdAt: string
}

let profiles: Profile[] = []

export async function GET(_req: NextRequest) {
	return NextResponse.json(profiles)
}

export async function POST(req: NextRequest) {
	try {
		const data = await req.json()
		const id = typeof crypto?.randomUUID === 'function' ? crypto.randomUUID() : Date.now().toString()
		const profile: Profile = {
			id,
			name: data.name ?? 'Anonymous',
			email: data.email ?? '',
			createdAt: new Date().toISOString(),
		}
		profiles.push(profile)
		return NextResponse.json(profile, { status: 201 })
	} catch (err) {
		return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
	}
}

export async function PUT(req: NextRequest) {
	try {
		const data = await req.json()
		if (!data?.id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
		const idx = profiles.findIndex((p) => p.id === data.id)
		if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 })
		profiles[idx] = { ...profiles[idx], ...data, id: profiles[idx].id }
		return NextResponse.json(profiles[idx])
	} catch (err) {
		return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
	}
}

export async function DELETE(req: NextRequest) {
	const url = new URL(req.url)
	const id = url.searchParams.get('id')
	if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
	const idx = profiles.findIndex((p) => p.id === id)
	if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 })
	const [deleted] = profiles.splice(idx, 1)
	return NextResponse.json(deleted)
}

