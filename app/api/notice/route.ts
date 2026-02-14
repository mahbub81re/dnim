import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { NoticeModel } from '@/models/Notice';

export async function GET() {
    await connectDB();
    const notices = await NoticeModel.find().sort({ createdAt: -1 });
    return NextResponse.json(notices);
}

export async function POST(req: NextRequest) {
    try {
        await connectDB();
        const data = await req.json();
        const notice = await NoticeModel.create({
            title: data.title,
            body: data.body,
        });
        return NextResponse.json(notice, { status: 201 });
    } catch (err) {
        return NextResponse.json({ error: 'Failed to create notice' }, { status: 400 });
    }
}

export async function PUT(req: NextRequest) {
    try {
        await connectDB();
        const data = await req.json();
        if (!data?.id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

        const updatedNotice = await NoticeModel.findByIdAndUpdate(
            data.id,
            { title: data.title, body: data.body },
            { new: true } // returns the modified document
        );

        if (!updatedNotice) return NextResponse.json({ error: 'Not found' }, { status: 404 });
        return NextResponse.json(updatedNotice);
    } catch (err) {
        return NextResponse.json({ error: 'Invalid update' }, { status: 400 });
    }
}

export async function DELETE(req: NextRequest) {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

    const deletedNotice = await NoticeModel.findByIdAndDelete(id);
    if (!deletedNotice) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    
    return NextResponse.json({ message: 'Deleted successfully' });
}