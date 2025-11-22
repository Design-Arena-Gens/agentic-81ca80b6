import { createElement } from "react";
import { NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import NeptunePdf from "@/lib/pdf/neptuneDatasheet";

export async function GET() {
  const pdfBuffer = await renderToBuffer(createElement(NeptunePdf));

  return new NextResponse(pdfBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=neptune-business-plan-datasheet.pdf",
      "Content-Length": pdfBuffer.length.toString()
    }
  });
}
