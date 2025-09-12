// app/api/pdf/route.ts
import type { NextRequest } from 'next/server';

function sleep(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const urlParam = searchParams.get('url') || '';
  const format = (searchParams.get('format') || 'A4') as 'A4' | 'Letter';
  const waitUntil = (searchParams.get('waitUntil') as any) || 'networkidle0';
  const selectorToWaitFor = searchParams.get('selector') || 'main';

  const base =
    process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.BASE_URL ||
    `http://localhost:${process.env.PORT ?? 3000}`;

  const targetUrl = urlParam ? decodeURIComponent(urlParam) : `${base}/print`;

  // lazy require puppeteer to avoid crash if not installed
  let puppeteer: any;
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    puppeteer = require('puppeteer');
  } catch (err: any) {
    return new Response(
      `Puppeteer is not installed. Run 'npm i puppeteer'. ${err?.message || ''}`,
      {
        status: 500,
      }
    );
  }

  let browser: any;
  let page: any;
  const pageLogs: string[] = [];

  try {
    browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      headless: 'new',
    });

    page = await browser.newPage();

    page.on('console', (msg: any) => {
      try {
        const text = msg
          .args()
          .map((a: any) => a.toString())
          .join(' ');
        pageLogs.push(`[console:${msg.type()}] ${text}`);
        // eslint-disable-next-line no-console
        console.log('[PUPPETEER console]', msg.type(), text);
      } catch (e) {}
    });

    page.on('pageerror', (err: any) => {
      pageLogs.push(`[pageerror] ${err?.stack || err?.message || String(err)}`);
      // eslint-disable-next-line no-console
      console.error('[PUPPETEER pageerror]', err);
    });

    page.on('requestfailed', (reqFailed: any) => {
      pageLogs.push(
        `[requestfailed] ${reqFailed.url()} ${reqFailed.failure()?.errorText || ''}`
      );
      // eslint-disable-next-line no-console
      console.warn(
        '[PUPPETEER requestfailed]',
        reqFailed.url(),
        reqFailed.failure()?.errorText
      );
    });

    await page.setUserAgent(
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
    );

    await page.emulateMediaType('screen');
    await page.setViewport({ width: 1200, height: 900 });

    const gotoOpts = { waitUntil, timeout: 45_000 };
    await page.goto(targetUrl, gotoOpts);

    // prefer waiting for a stable selector, fallback to sleep if not found
    try {
      await page.waitForSelector(selectorToWaitFor, { timeout: 6_000 });
      await sleep(400);
    } catch (err) {
      pageLogs.push(
        `[debug] selector "${selectorToWaitFor}" not found within 6s — falling back to wait`
      );
      await sleep(1500);
    }

    await sleep(600);

    const pdfBuffer = await page.pdf({
      format,
      printBackground: true,
      margin: { top: '16mm', bottom: '16mm', left: '12mm', right: '12mm' },
    });

    await browser.close();

    if (!pdfBuffer || pdfBuffer.length < 200) {
      return new Response(
        `Generated PDF is unexpectedly small (${pdfBuffer?.length || 0}). Page logs:\n\n${pageLogs.join(
          '\n'
        )}\n\nTarget URL: ${targetUrl}`,
        { status: 500 }
      );
    }

    return new Response(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Length': String(pdfBuffer.length),
        'Content-Disposition': `attachment; filename="export.pdf"`,
      },
    });
  } catch (err: any) {
    if (page) {
      try {
        // attempt screenshot for debugging (may fail in some envs)
        await page
          .screenshot({ encoding: 'base64', fullPage: true })
          .catch(() => null);
      } catch {}
    }

    if (browser) {
      try {
        await browser.close();
      } catch {}
    }

    const msg = err?.message || String(err);
    const body = `Failed to generate PDF: ${msg}\n\nPage logs:\n${pageLogs.join('\n')}\n\nTarget URL: ${targetUrl}`;
    return new Response(body, { status: 500 });
  }
}
