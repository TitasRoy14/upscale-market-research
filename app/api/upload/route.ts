import { NextResponse } from 'next/server';
// import { writeFile, mkdir } from 'fs/promises';
// import { join } from 'path';
// import { existsSync } from 'fs';
import { put } from '@vercel/blob';

// export async function POST(req: Request) {
//   try {
//     const file = req.body;
//     const filename = req.headers.get('filename') || 'image.png';
//     const contentType = req.headers.get('content-type') || 'image/png';
//     const fileType = `.${contentType.split('/')[1]}`;

//     if (!file) {
//       return NextResponse.json({ error: 'No file provided' }, { status: 400 });
//     }

//     if(file) {
//         m
//     }

//     const imagesDir = join(process.cwd(), 'public', 'images');
//     if (!existsSync(imagesDir)) {
//       await mkdir(imagesDir, { recursive: true });
//     }

//     const timestamp = Date.now();
//     const finalName = filename.includes(fileType)
//       ? `${timestamp}-${filename}`
//       : `${timestamp}-${filename}${fileType}`;
//     const filepath = join(imagesDir, finalName);

//     const bytes = await file;
//     const buffer = Buffer.from(await new Response(bytes).arrayBuffer());
//     await writeFile(filepath, buffer);

//     const url = `/images/${finalName}`;

//     return NextResponse.json({
//       url,
//       pathname: finalName,
//       contentType,
//       size: buffer.length,
//     });
//   } catch (error) {
//     console.error('Error uploading file:', error);
//     return NextResponse.json(
//       { error: 'Error uploading file' },
//       { status: 500 }
//     );
//   }
// }

export async function POST(req: Request) {
  try {
    const filename = req.headers.get('filename') || 'image.png';
    const contentType = req.headers.get('content-type') || 'image/png';

    if (!req.body) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const blob = await put(filename, req.body, {
      access: 'public',
      contentType,
    });

    return NextResponse.json({
      url: blob.url,
      pathname: blob.pathname,
      contentType: blob.contentType,
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json({ error: 'Error uploading file' }, { status: 500 });
  }
}
